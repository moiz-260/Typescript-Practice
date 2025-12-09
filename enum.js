var paymentrequeststatus;
(function (paymentrequeststatus) {
    paymentrequeststatus["pending"] = "is pending";
    paymentrequeststatus["completed"] = "is completed";
    paymentrequeststatus["failed"] = "is failed";
})(paymentrequeststatus || (paymentrequeststatus = {}));
var paymentdetail = function (detail) {
    if (detail === paymentrequeststatus.completed) {
        console.log('Payment completed successfully.');
    }
    else if (detail === paymentrequeststatus.failed) {
        console.log('Payment failed. Please try again.');
    }
    else {
        console.log('Payment is still pending.');
    }
};
paymentdetail(paymentrequeststatus.completed);
paymentdetail(paymentrequeststatus.failed);
paymentdetail(paymentrequeststatus.pending);
