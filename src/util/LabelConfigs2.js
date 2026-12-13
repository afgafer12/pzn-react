const configs = {
    bg: {
      // primary: "bg-primary",
      primary: "bg-success text-white",
      primary: "bg-white text-success",
      // primary: "bg-orange text-white",
      secondary: "bg-secondary text-white",
      // primary: "bg-primary text-white",
      colorName: "success",
    },
    text: {
      // primary: "text-primary",
      primary: "text-success",
      // primary: "text-orange",
    },
}
const labelConfigs2 = {
  ...configs,
  //app
  app:{
    name: "Porjo Commerce",
    icon: "fa fa-opencart",
    // bgPrimary: configs.bg.primary+"",
    textPrimary: "text-success",
    themeClass: "theme-sucess",
    wrapLblClass: "label-v1",
  },
  submitForm: {
    btn: `btn btn-${configs.bg.colorName} w-100 fw-boldx `,
    // icon: "fa fa-save",
    icon: "fa fa-save",
    // icon: "fa fa-check",
  }, 
  save: {
    lbl: "Simpan",
    btn: "btn btn-success fw-bold",
    btnIcon: "btn btn-outline-primary btn-sm",
    icon: "fa fa-plus",
  }, 
  create: {
    lbl: "Buat",
    // btn: "btn btn-success fw-bold",
    btn: "btn btn-outline-success fw-bold",
    btnIcon: "btn btn-outline-primary btn-sm",
    icon: "fa fa-plus",
  }, 
  edit: {
    lbl: "Ubah",
    btn: "btn btn-primary",
    // btnIcon: "btn btn-light btn-smx border",
    // btnIcon: "btn btn-outline-dark btn-smx",
    btnIcon: "btn btn-outline-dark xbg-white ",
    // icon: "fa fa-pencil-square-o",
    icon: "fa fa-pencil",
    success: 'edit berhasil'
  }, 
  delete: {
    lbl: "Delete",
    btn: "btn btn-danger",
    btnVrnt: "light",
    // btnIcon: "btn btn-light btn-smx border",
    // btnIcon: "btn btn-outline-dark btn-smx",
    btnIcon: "btn btn-outline-dark xbg-white ",
    icon: "fa fa-trash-o",
    success: 'hapus berhasil',
    failed: 'hapus gagal',
  }, 
  add: {
    lbl: "Tambah",
    btn: "btn btn-outline-success fw-bold",
    icon: "fa fa-plus",
    success: 'tambah berhasil',
  },
  plus: {
    lbl: "plus",
    btn: "btn "+configs.bg.secondary,
    icon: "fa fa-plus",
  },
  minus: {
    lbl: "minus",
    btn: "btn "+configs.bg.secondary,
    icon: "fa fa-minus",
  },
  list: {
    lbl: "Data",
    btn: "btn btn-primary",
    icon: "fa fa-table",
  }, 
  view: {
    lbl: "Lihat",
    btn: "btn btn-info",
    // btnIcon: "btn btn-light border",
    // btnIcon: "btn btn-outline-dark btn-smx",
    btnIcon: "btn btn-outline-dark xbg-white ",
    icon: "fa fa-eye",
    // btnIconVrnt: "outline-dark",
    btnIconVrnt: "outline-dark xbg-white",
  }, 
  detil: {
    lbl: "Detail",
    btn: "btn btn-info",
    // btnIcon: "btn btn-light border",
    // btnIcon: "btn btn-outline-dark btn-smx",
    btnIcon: "btn btn-outline-dark xbg-white ",
    icon: "fa fa-eye",
    btnIconVrnt: "light",
  },
  popUp:{ 
    lbl: "Pop up",
    btn: "btn btn-info",
    btnIcon: "btn btn-outline-primary btn-sm",
    icon: "fa fa-external-link",
    variant: "outline-primary btn-sm",
  },
  signIn:{ 
    // lbl: "Sign In",
    // icon: "fa fa-sign-in In me-1",
    icon: "",
  },
  signOut:{ 
    // lbl: "Sign In",
    icon: "fa fa-sign-in In me-1",
    icon: "",
  },
  jual:{ 
    lbl: "Penjualan",
  },
  pay:{ 
    icon: "fa fa-money",
    lbl: "Bayar",
  },
  payment:{ 
    lbl: "Pembayaran",
  },
  cart: {
    lbl: "Keranjang",
    icon: "fa fa-cart-plus",
  },
  order: {
    lbl: "Jual",
    icon: "fa fa-money",
  },
  sell: {
    lbl: "Jual",
    icon: "fa fa-money",
  },

  //component 
  table: {
    class: "table table-borderedx table-sm",
  },
  btn:{ 
    outlineSm: "btn btn-outline-primary btn-sm",
    vrntOutlSm: "outline-primary",
  },
  link:{ 
    btn: "btn btn-primary",
  },
  action:{ 
    btn: "btn btn-outline-dark xbg-white ",
  },
  upload:{ 
    lbl: "Unggah",
    btn: "btn btn-primary",
    icon: "fa fa-upload me-1",
  },
  navBar:{ 
    class: "nav-bar-app bg-white",
    theme: "light",
    // barBottom: configs.bg.primary,
    barBottom: "bg-success",
  },
  image: {
    lbl: 'Gambar'
  }
}

export default labelConfigs2;
