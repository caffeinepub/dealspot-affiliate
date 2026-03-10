import Text "mo:core/Text";
import Iter "mo:core/Iter";
import Runtime "mo:core/Runtime";
import Array "mo:core/Array";
import Map "mo:core/Map";

actor {
  type Product = {
    id : Nat;
    title : Text;
    description : Text;
    imageUrl : Text;
    affiliateUrl : Text;
    category : Text; // "recommended" or "featured"
    price : Text;
  };

  var nextId = 1;

  let products = Map.empty<Nat, Product>();

  public shared ({ caller }) func addProduct(title : Text, description : Text, imageUrl : Text, affiliateUrl : Text, category : Text, price : Text) : async () {
    if (category != "recommended" and category != "featured") {
      Runtime.trap("Category must be 'recommended' or 'featured'");
    };
    let product : Product = {
      id = nextId;
      title;
      description;
      imageUrl;
      affiliateUrl;
      category;
      price;
    };
    products.add(nextId, product);
    nextId += 1;
  };

  public query ({ caller }) func getAllProducts() : async [Product] {
    products.values().toArray();
  };

  public query ({ caller }) func getProductsByCategory(category : Text) : async [Product] {
    products.values().toArray().filter(
      func(p) {
        Text.equal(p.category, category);
      }
    );
  };

  public query ({ caller }) func searchProducts(keyword : Text) : async [Product] {
    let lowerKeyword = keyword.toLower();
    products.values().toArray().filter(
      func(p) {
        p.title.toLower().contains(#text lowerKeyword) or p.description.toLower().contains(#text lowerKeyword);
      }
    );
  };

  public shared ({ caller }) func initializeSampleProducts() : async () {
    if (products.size() > 0) { Runtime.trap("Products already initialized") };

    let sampleProducts : [Product] = [
      {
        id = 1;
        title = "Wireless Bluetooth Headphones";
        description = "High-quality noise-cancelling headphones with 30-hour battery life.";
        imageUrl = "https://example.com/image1.jpg";
        affiliateUrl = "https://amazon.com/product1";
        category = "recommended";
        price = "$89.99";
      },
      {
        id = 2;
        title = "Smart Fitness Tracker";
        description = "Track your steps, heart rate, and sleep patterns effortlessly.";
        imageUrl = "https://example.com/image2.jpg";
        affiliateUrl = "https://amazon.com/product2";
        category = "featured";
        price = "$49.99";
      },
      {
        id = 3;
        title = "Portable Solar Charger";
        description = "Charge your devices anywhere with this compact solar power bank.";
        imageUrl = "https://example.com/image3.jpg";
        affiliateUrl = "https://amazon.com/product3";
        category = "recommended";
        price = "$29.99";
      },
      {
        id = 4;
        title = "Ergonomic Office Chair";
        description = "Support your back and improve posture during long work hours.";
        imageUrl = "https://example.com/image4.jpg";
        affiliateUrl = "https://amazon.com/product4";
        category = "featured";
        price = "$199.99";
      },
      {
        id = 5;
        title = "4K Action Camera";
        description = "Capture stunning outdoor adventures with this waterproof camera.";
        imageUrl = "https://example.com/image5.jpg";
        affiliateUrl = "https://amazon.com/product5";
        category = "recommended";
        price = "$149.99";
      },
      {
        id = 6;
        title = "Home Barista Coffee Maker";
        description = "Brew barista-quality coffee at home with advanced features.";
        imageUrl = "https://example.com/image6.jpg";
        affiliateUrl = "https://amazon.com/product6";
        category = "featured";
        price = "$129.99";
      },
      {
        id = 7;
        title = "Noise-Cancelling Earbuds";
        description = "Experience immersive sound and block unwanted background noise.";
        imageUrl = "https://example.com/image7.jpg";
        affiliateUrl = "https://amazon.com/product7";
        category = "recommended";
        price = "$59.99";
      },
      {
        id = 8;
        title = "Compact Air Fryer";
        description = "Cook healthy meals quickly with this easy-to-use air fryer.";
        imageUrl = "https://example.com/image8.jpg";
        affiliateUrl = "https://amazon.com/product8";
        category = "featured";
        price = "$79.99";
      },
    ];

    for (product in sampleProducts.values()) {
      products.add(product.id, product);
      if (product.id >= nextId) {
        nextId := product.id + 1;
      };
    };
  };
};
