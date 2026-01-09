export const typeDefs = `#graphql

type User{
    _id: ID!
    name: String!
    email: String!
    docuemnts: [Document!]
    comments: [Comment!]

}

type Document {
_id: ID!
title: String!
content: String!
owner: User!
isCode: Boolean!
comments:[Comment!]
}


type Comment{
    _id: ID!
    text: String!
    selection: String!
    user: User!
    document: Document!
}
type Query{
    docuemnts: [Document]
    document(id: ID!): Document
    user (id: ID!): User
    users: [User]
    comments:[Comment]
    comment(id: ID):[Comment]
}

type Mutation {
    deleteDocument(id: ID!): Boolean!
    addDocument(document: AddDocumentInput!): Document
}

input AddDocumentInput{
    title: String!
    content: String!
    isCode: Boolean!
}

`;
