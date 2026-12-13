import {Link, useParams} from "react-router";
import {useEffect, useState} from "react";
import {useEffectOnce, useLocalStorage} from "react-use";
import {alertError, alertSuccess} from "../../lib/alert.js";
import { Card } from "react-bootstrap";
import lbl from "../../util/LabelConfigs2.js";
import { useImmer } from "use-immer";
import { bayarDetil } from "../../lib/api/BayarApi.js";

export default function BayarForm({id, onSubmit, wrapper}) {
  const entitas = lbl.payment.lbl;
  const { id: urlId } = useParams();
  id = id ?? urlId;
  const [bayar, setBayar] = useImmer({});

  async function fetchBayar() {
    try{
      const response = await bayarDetil(id);
      if (response.status === 200) {
        const responseBody = response.data;
        setBayar(responseBody.data);
      }
    } catch(err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  }

  useEffectOnce(() => {
    if(id){
      fetchBayar();
    }
  })
  const formBayar = <>
  <div style={{height:'800px'}}>
    <iframe style={{height:'100%'}}
      src={`https://app.sandbox.midtrans.com/snap/v4/redirection/${bayar.token}`}></iframe>
    {/* {JSON.stringify(id)}
    {JSON.stringify(bayar.token)} */}
  </div>
  </>

  if(wrapper == 'none'){
    return formBayar;
  }
  return <>
    <Card>
      <Card.Header as="h5">
        {entitas}
      </Card.Header>
      <Card.Body>
        {formBayar}
      </Card.Body>
    </Card>
  </>
}