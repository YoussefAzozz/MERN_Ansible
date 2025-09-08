const uri = "mongodb://{{ mongo_root_user }}:{{ mongodb_root_pasword }}@localhost:{{ mongodb_port }}";
const dbName = "admin";

const connection = new Mongo(uri);

const db = connection.getDB(dbName);
