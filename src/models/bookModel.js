const { ObjectId } = require('mongodb');
const { getDB } = require('../data/connection');

class BookModel
{
    static async getCollection() {
        const db = await getDB();
        return db.collection("books");
    }

    static async find(filter = {}, sort = {}){
        const col = await this.getCollection();
        return col.find(filter).sort(sort).toArray();
    }

    static async findById(id){
        const col = await this.getCollection();
        return col.findOne({ _id: new ObjectId(id) });
    }

    static async insert(data){
        const col = await this.getCollection();
        return col.insertOne(data);
    }

    static async update(id, data){
        const col = await this.getCollection();
        return col.updateOne(
            { _id: new ObjectId(id) },
            { $set: { 
                title: data.title,
                author: data.author,
                genre: data.genre,
                year: data.year,
                description: data.description
             } }
        );
    }

    static async delete(id){
        const col = await this.getCollection();
        return col.deleteOne({ _id: new ObjectId(id) });
    }
}
module.exports = BookModel;