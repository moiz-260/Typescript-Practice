enum paymentrequeststatus {
    pending = 'is pending',
    completed = 'is completed',
    failed = 'is failed'
}
const paymentdetail = (detail : paymentrequeststatus)=>{
    if (detail === paymentrequeststatus.completed) {
        console.log('Payment completed successfully.');
    }
    else if (detail === paymentrequeststatus.failed) {
        console.log('Payment failed. Please try again.');
    }
    else {
        console.log('Payment is still pending.');
    }
}
paymentdetail(paymentrequeststatus.completed);
paymentdetail(paymentrequeststatus.failed);
paymentdetail(paymentrequeststatus.pending);