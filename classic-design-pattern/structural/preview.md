**Definition**

# Structural Design Patterns

Solutions for composing classes and objects to form larger structures while keeping them flexible and efficient. They focus on simplifying relationships between entities to ensure system maintainability and scalability.

# Decorator like higher order components in react

- Problem to Solve: Add additional functionality to objects dynamically without modifying their structure.
- Solution: Wrap an object with another object that adds the desired behavior.
- Use Cases:
  - Adding logging, validation, or caching to method calls.
  - Extending user interface components with additional features.
  - Wrapping API responses to format or process data before passing it on.

**Decorator**

app.js

```js
class Button {
  render() {}
}
class DecoratedButton extends Button {
  render() {
    super.render();
    // Decorating code
  }
}
```

**Adding logging, validation, or caching to method calls**

app.js

```js
function withLoggingAndValidation(method) {
  return function (amount) {
    if (typeof amount !== "number" || amount < 0) {
      throw new Error("Amount must be a non-negative number");
    }

    console.log(`Calling checkout with ${amount}`);
    return method.call(this, amount);
  };
}

class Cart {
  checkout(amount) {
    return `Charged $${amount}`;
  }
}

Cart.prototype.checkout = withLoggingAndValidation(Cart.prototype.checkout);
console.log(new Cart().checkout(25));
```

**Wrapping API responses to format or process data before passing it on**

app.js

```js
function withFormattedResponse(fetchUser) {
  return async function (...args) {
    const response = await fetchUser(...args);
    return {
      id: response.user_id,
      name: response.full_name.trim(),
    };
  };
}

async function fetchUserFromApi() {
  return { user_id: 7, full_name: " Ada Lovelace " };
}

const getUser = withFormattedResponse(fetchUserFromApi);
getUser().then(console.log); // { id: 7, name: "Ada Lovelace" }
```

# Adapter

- Problem to Solve: Allow incompatible interfaces to work together.
- Solution: Create an adapter that translates one interface into another that a client expects.
- Use Cases:
  - Integrating third-party libraries with diﬀerent interfaces into your application.
  - Adapting legacy code to work with new systems or APIs.
  - Converting data formats.

**Integrating a third-party payment library**

app.js

```js
class ThirdPartyPaymentGateway {
  makePayment(amountInCents) {
    return `Paid ${amountInCents} cents`;
  }
}

class PaymentAdapter {
  constructor(gateway) {
    this.gateway = gateway;
  }

  pay(amountInDollars) {
    return this.gateway.makePayment(Math.round(amountInDollars * 100));
  }
}

const payment = new PaymentAdapter(new ThirdPartyPaymentGateway());
console.log(payment.pay(12.5)); // Paid 1250 cents
```

**Converting data formats**

app.js

```js
const csvUserService = {
  getUsersCsv() {
    return "1,Ada\n2,Grace";
  },
};

const userServiceAdapter = {
  csvService: csvUserService,

  getUsers() {
    return this.csvService
      .getUsersCsv()
      .split("\n")
      .map((row) => {
        const [id, name] = row.split(",");
        return { id: Number(id), name };
      });
  },
};

console.log(userServiceAdapter.getUsers()); // [{ id: 1, name: "Ada" }, { id: 2, name: "Grace" }]
```

# Mixins

- Problem to Solve: Share functionality between classes without using inheritance.
- Solution: Create a class containing methods that can be used by other classes and apply it to multiple classes.
- Use Cases:
  - Integrating third-party libraries with diﬀerent interfaces into your application.
  - Adapting legacy code to work with new systems or APIs.
  - Converting data formats.

**Mixins**

app.js

```js
let sayHiMixin = {
  sayHi() {
    alert(`Hello ${this.name}`);
  },
};
class User {
  name;
}
Object.assign(User.prototype, sayHiMixin);
```

# Value Object

- Problem to Solve: Represent a value that is immutable and distinct from other objects based on its properties rather than its identity.
- Solution: Create a class where instances are considered equal if all their properties are equal and ensure the object is immutable.
- Use Cases:
  - Representing complex data types like money, coordinates, or dates.

**Value Object**

app.js

```js
class Money {
  constructor(amount, currency) {
    this.amount = amount;
    this.currency = currency;
    // Freeze the object to make it immutable
    Object.freeze(this);
  }

  equals(other) {
    return other instanceof Money &&
      this.amount === other.amount &&
      this.currency === other.currency;
  }
}
```
