process.env.NODE_ENV = "test";

import app from "../server.mjs"; // din Express-app
import { connectTestDB, disconnectTestDB, clearDB } from "./setup.js";
import * as chai from "chai";
import { request, default as chaiHttp } from "chai-http";
chai.use(chaiHttp);
chai.should();

let authToken; // JWT från signup/signin
let createdDocId;

before(async () => {
  await connectTestDB();

  // Signup
  const signupRes = await request.execute(app).post("/api/auth/signup").send({
    name: "Test User",
    email: "testuser@example.com",
    password: "123456789",
  });

  signupRes.should.have.status(201);
  authToken = signupRes.body.token;

  // Logga in för att sätta cookie
  const signinRes = await request
    .execute(app)
    .post("/api/auth/signin")
    .send({ email: "testuser@example.com", password: "123456789" });

  signinRes.should.have.status(200);

  // Spara cookie från Set-Cookie header
  const cookies = signinRes.headers["set-cookie"];
  if (cookies && cookies.length > 0) {
    authToken = cookies[0].split(";")[0]; // token=<JWT>
  }
});

after(async () => {
  await clearDB();
  await disconnectTestDB();
});

describe("GraphQL API with Cookie Auth", () => {
  it("should fetch documents via GraphQL proxy with cookie", async () => {
    const query = `
      query {
        docuemnts {
          title
          content
        }
      }
    `;

    const res = await request
      .execute(app)
      .post("/graphql")
      .set("Cookie", authToken)
      .send({ query });

    res.should.have.status(200);
    res.body.data.docuemnts.should.be.an("array");
  });
});

describe("GraphQL API with Cookie Auth", () => {
  it("should fetch documents via GraphQL proxy with cookie", async () => {
    const query = `
      query {
        docuemnts {
          title
          content
        }
      }
    `;

    const res = await request
      .execute(app)
      .post("/graphql")
      .set("Cookie", authToken)
      .send({ query });

    res.should.have.status(200);
    res.body.data.docuemnts.should.be.an("array");
  });

  it("should fetch users via GraphQL proxy with cookie", async () => {
    const query = `
      query {
        users {
          name
          email
       
        }
      }
    `;

    const res = await request
      .execute(app)
      .post("/graphql")
      .set("Cookie", authToken)
      .send({ query });

    res.should.have.status(200);
    res.body.should.have.property("data");
    res.body.data.should.have.property("users");

    const users = res.body.data.users;
    users.should.be.an("array");
    users.length.should.be.greaterThan(0);

    users.forEach((user) => {
      user.should.have.property("name");
      user.should.have.property("email");
    });
  });
});

describe("GraphQL API with Cookie Auth", () => {
  let documentId;
  it("should create a new document via GraphQL mutation with cookie", async () => {
    const mutation = `
      mutation AddDocument($input: AddDocumentInput!) {
        addDocument(document: $input) {
          _id
          title
          content
          isCode
        }
      }
    `;

    const variables = {
      input: {
        title: "GraphQL Cookie Doc",
        content: "This is a document created via GraphQL mutation",
        isCode: false,
      },
    };

    const res = await request
      .execute(app)
      .post("/graphql")
      .set("Cookie", authToken)
      .send({
        query: mutation,
        variables,
      });

    documentId = res.body.data.addDocument._id;
    res.should.have.status(200);
    res.body.should.have.property("data");
    res.body.data.should.have.property("addDocument");
    res.body.data.addDocument.should.include({
      title: "GraphQL Cookie Doc",
      content: "This is a document created via GraphQL mutation",
      isCode: false,
    });
  });

  it("should fetch documents with nested owner and comments", async () => {
    const query = `
      query {
        docuemnts {
          title
          owner {
            name
            comments {
              _id
            }
          }
        }
      }
    `;

    const res = await request
      .execute(app)
      .post("/graphql")
      .set("Cookie", authToken)
      .send({ query });

    res.should.have.status(200);
    res.body.should.have.property("data");
    res.body.data.should.have.property("docuemnts");

    const documents = res.body.data.docuemnts;
    documents.should.be.an("array");
    documents.length.should.be.greaterThan(0);

    documents.forEach((doc) => {
      doc.should.have.property("title");
      doc.should.have.property("owner");
      doc.owner.should.have.property("name");
      doc.owner.should.have.property("comments");
      doc.owner.comments.should.be.an("array");

      doc.owner.comments.forEach((comment) => {
        comment.should.have.property("_id");
      });
    });
  });

  it("should delete a document via GraphQL mutation with cookie", async () => {
    const mutation = `
      mutation DeleteDocument($id: ID!) {
        deleteDocument(id: $id)
      }
    `;

    const variables = { id: documentId };

    const res = await request
      .execute(app)
      .post("/graphql")
      .set("Cookie", authToken)
      .send({
        query: mutation,
        variables,
      });

    res.should.have.status(200);
    res.body.should.have.property("data");
    res.body.data.should.have.property("deleteDocument").that.is.true;
  });
});
