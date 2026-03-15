var Customer = /** @class */ (function () {
    function Customer() {
    }
    Customer.prototype.greet = function () {
        return "Hello ".concat(this.firstName, " ").concat(this.lastName);
    };
    return Customer;
}());
var customer = new Customer();
customer.firstName = "Heemal";
customer.lastName = "Syangbo";
console.log(customer.greet());
