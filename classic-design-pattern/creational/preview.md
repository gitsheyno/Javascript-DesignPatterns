They aim to solve the problems associated with creating objects in a way that enhances flexibility and reuse of existing code. The primary purpose of creational patterns is to separate the logic of object creation from the rest of the code

classic patterns try to decouple code all the time in to different layers then they can cuminucate

# Signletron

- Problem to Solve: Ensure that a class has only one instance and provide a global point of access to it.
- Solution: Restrict instantiation of the class to one object and provide a method to access this instance.
- Use Cases:
  - Managing a global configuration object.
  - Database connection pooling.
  - Logging service.
  - State management.

app.js

```js
const Database = {
open: async () => {}
sendQuery: async (query) => {}
};
```

# Factory

- Problem to Solve: Object creation can become complex and may involve multiple steps, conditional logic, or dependencies.
- Solution: The factory pattern encapsulates the object creation process within a separate method or class, isolating it from the rest of the application logic.
- Use Cases:
  - UI element creation
  - Diﬀerent types of notifications
  - Data Parsers

Factory

app.js

```js
class PDFReader extends Reader {}
class CSVReader extends Reader {}
class SQLReader extends Reader {}
class Reader {
static getReader(url) {
// based on the return type of the URL
// we return one of the possible readers
}
}
```
