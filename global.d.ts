declare global {
  var mongoose: {
    conn: any;
    promise: any;
  };

  interface Window {
    Razorpay: any;
  }
}

export {};
