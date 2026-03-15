class Customer {

    private firstName: string;
    private lastName: string;

    constructor(firstName: string, lastName: string) {
        this.firstName = firstName;
        this.lastName = lastName;
    }

    greet(): string {
        return `Hello ${this.firstName} ${this.lastName}`;
    }
}

let customer = new Customer("Heemal", "Syangbo");

console.log(customer.greet());
