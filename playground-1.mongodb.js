// Sélectionner/créer la base de données contact
use("contact");

// Créer la collection contactlist
db.createCollection("contactlist");

/*db.contactlist.insertMany([
  { lastName: "Ben", firstName: "Moris", email: "ben@gmail.com", age: 26 },
  { lastName: "Kefi", firstName: "Seif", email: "kefi@gmail.com", age: 15 },
  { lastName: "Emilie", firstName: "brouge", email: "emilie.b@gmail.com", age: 40 },
  { lastName: "Alex", firstName: "brown", age: 4 },
  { lastName: "Denzel", firstName: "Washington", age: 3 }
]);

//Afficher tous les contacts
db.contactlist.find().pretty();*/

//Afficher un contact par _id
//db.contactlist.findOne({ _id: ObjectId("69cae83de9298d1b70eef8db") });

//Afficher tous les contacts avec age > 18
//db.contactlist.find({ age: { $gt: 18 } }).pretty()

//Afficher tous les contacts avec age > 18 et dont le nom contient "ah"
/*db.contactlist.find({ 
  age: { $gt: 18 },
  lastName: /ah/i  
}).pretty();*/


//Modifier le prénom de Kefi Seif en Kefi Anis
/*db.contactlist.updateOne(
  { lastName: "Kefi", firstName: "Seif" },
  { $set: { firstName: "Anis" } }
);*/


//Supprimer les contacts de moins de 5 ans
//db.contactlist.deleteMany({ age: { $lt: 5 } });


//Afficher la liste finale des contacts
db.contactlist.find().pretty();