const fs = require('fs');
const path = require('path');

const fileLocation = path.join(__dirname, "..", "data", "productData.json");

module.exports = class Product {
    constructor(pid, pname, pprice, pcolor, pdescription) {
        this.id = pid;
        this.product_name = pname;
        this.product_price = pprice;
        this.product_color = pcolor;
        this.product_description = pdescription;
    }
    saveProduct() {
        fs.readFile(fileLocation, (err, fileContent) => {
            let productData = [];

            try {
                if (!err) {
                    productData = JSON.parse(fileContent);
                }
                // console.log("Data to be added:", this);
                //Add new data to existing file
                productData.push(this);
                fs.writeFile(fileLocation, JSON.stringify(productData), (err) => {
                    if (err) {
                        console.log("Error to write File", err);
                    }
                    else {
                        console.log("Done");

                    }
                })

            }
            catch (error) {
                console.log("Error while processing data", error);
            }
        })
    };
    static fetchData(callback) {
        fs.readFile(fileLocation, (err, fileContent) => {
            if (err) {
                callback([]);
            }

            try {
                callback(JSON.parse(fileContent));

            }
            catch (error) {
                console.log(error);
                callback([]);
            }
        })
    }
    static getProductByID(id, callback) {
        fs.readFile(fileLocation, (err, fileContent) => {
            if (err) {
                return callback(err, null);
            }
            try {
                const productData = JSON.parse(fileContent);
                const product = productData.find((prod) => prod.id === id)

                if (!product) {
                    console.log("Product not found", id);
                    return callback(null, null)

                }
                callback(null, product)
            }
            catch (error) {
                callback(error, null)
            }
        });
    }
    static editData(id, updatedData, callback) {
        fs.readFile(fileLocation, (err, fileContent) => {
            if (err) {
                return callback(err,null);
            }
            try {
                const productArray = JSON.parse(fileContent);
                //find the product using id
                const index = productArray.findIndex(prod => prod.id === id);
                // console.log("Inddex of product to be updated",index);
                //check if the product exist
                if (index === -1) {
                    console.log("Product not found",id);
                    return callback(null, false)
                }
                let newValue = {...productArray[index],...updatedData}
                // console.log("old", productArray[index], "new", updatedData);

                productArray.splice(index, 1, newValue);
                // console.log("new product array", productArray);
                //writefile in json
                fs.writeFile(fileLocation, JSON.stringify(productArray),
                    (err) => {
                        if (err) {
                            return callback(err,null);
                        }
                        console.log("Product Updated Successfully");

                        callback(null, productArray[index])
                    }
                );

            }
            catch (error) {
                callback(error);
            }
        })
    }
    static deleteData(id, callback){
        fs.readFile(fileLocation, (err, fileContent) => {
            if (err) {
                return callback(err,null);
            }
            try {
                const productArray = JSON.parse(fileContent);
                //find the product using id
                const index = productArray.findIndex(prod => prod.id === id);
                // console.log("Inddex of product to be updated",index);
                //check if the product exist
                if (index === -1) {
                    console.log("Product not found",id);
                    return callback(null, false)
                }
                // let newValue = {...productArray[index],...updatedData}
                // console.log("old", productArray[index], "new", updatedData);

                const deleteingProduct= productArray.splice(index, 1);
                const deleteProduct= deleteingProduct[0];
                // console.log("new product array", productArray);
                //writefile in json
                fs.writeFile(fileLocation, JSON.stringify(productArray),
                    (err) => {
                        if (err) {
                            return callback(err,null);
                        }
                        console.log("Product Deleted Successfully");

                        callback(null, deleteProduct)
                    }
                );

            }
            catch (error) {
                callback(error);
            }
        })
    }
}