class Customer {
    firstName!: string;
    lastName!: string;

    greet(): string {
        return `Hello ${this.firstName} ${this.lastName}`;
    }
}

let customer = new Customer();
customer.firstName = "Heemal";
customer.lastName = "Syangbo";

console.log(customer.greet());
