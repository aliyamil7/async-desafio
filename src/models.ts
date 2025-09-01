import * as jsonfile from "jsonfile";

class Contact {
  id?: number = undefined;
  name: string = "";
}

class ContactsCollection {
  data: Contact[] = [];
  load() {
    // usar la version Async (readFile)
    const jsonfile = require("jsonfile");
    const file = "./contacts.json";
    return jsonfile
      .readFile(file)
      .then((obj) => {
        this.data = obj;
        console.dir(obj);
      })
      .catch((error) => console.error(error));
  }
  getAll() {
    return this.data;
  }
  addOne(contact: Contact) {
    this.data.push(contact);
  }
  save() {
    const jsonfile = require("jsonfile");

    const file = "./contacts.json";
    const data = this.data;

    return jsonfile
      .writeFile(file, data)
      .then((res) => {
        console.log("Write complete");
      })
      .catch((error) => console.error(error));
  }
  getOneById(id) {
    const encontrado = this.data.find((contacto) => {
      if (contacto?.id == id) {
        return true;
      }
    });

    return encontrado;
  }
}
export { ContactsCollection, Contact };
