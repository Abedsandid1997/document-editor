// process.env.NODE_ENV = "test";
// import * as chai from "chai";
// import { request, default as chaiHttp } from "chai-http";

// import app from "../server.mjs"; // din Express-app
// import { connectTestDB, disconnectTestDB, clearDB } from "./setup.js";
// import * as chai from "chai";
// import { request, default as chaiHttp } from "chai-http";
// chai.use(chaiHttp);
// chai.should();

// before(async () => {
//   await connectTestDB();
// });

// after(async () => {
//   await clearDB();
//   await disconnectTestDB();
// });

// describe("GET documents request", () => {
//   it("should get a list of documents", (done) => {
//     request
//       .execute(app)
//       .get("/api/document")
//       .end((err, res) => {
//         res.should.have.status(200);
//         res.body.should.be.an("array");
//         res.body.should.have.length(0);
//         done();
//       });
//   });
// });

// describe("Documents API", () => {
//   let createdId;
//   it("should create a new document", (done) => {
//     request
//       .execute(app)
//       .post("/api/document")
//       .send({ title: "Test Doc", content: "Hello World" })
//       .end((err, res) => {
//         res.should.have.status(201);
//         res.body.should.be.an("object");
//         res.body.document.should.have.property("_id");

//         createdId = res.body.document._id;
//         done();
//       });
//   });

//   it("should get a list of documents", (done) => {
//     request
//       .execute(app)
//       .get("/api/document")
//       .end((err, res) => {
//         res.should.have.status(200);
//         res.body.should.be.an("array");
//         res.body.should.have.length(1);
//         res.body[0].should.be.an("object");
//         res.body[0].title.should.equal("Test Doc");
//         done();
//       });
//   });

//   it("should get a document by its id", (done) => {
//     request
//       .execute(app)
//       .get(`/api/document/${createdId}`)
//       .end((err, res) => {
//         res.should.have.status(200);
//         res.body.should.be.an("object");
//         res.body.document.title.should.equal("Test Doc");
//         res.body.document.content.should.equal("Hello World");
//         done();
//       });
//   });

//   it("should update a document", (done) => {
//     request
//       .execute(app)
//       .patch(`/api/document/update/${createdId}`)
//       .send({ title: "updated doc", content: "Hello World" })
//       .end((err, res) => {
//         res.should.have.status(201);
//         res.body.should.be.an("object");
//         res.body.document.title.should.equal("updated doc");
//         done();
//       });
//   });
// });
