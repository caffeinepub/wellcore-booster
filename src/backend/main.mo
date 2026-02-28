import Set "mo:core/Set";
import Text "mo:core/Text";
import Runtime "mo:core/Runtime";
import Array "mo:core/Array";
import Principal "mo:core/Principal";
import Order "mo:core/Order";
import Nat "mo:core/Nat";

actor {
  type Price = {
    amount : Nat;
    currency : Text;
    description : Text;
  };

  module Price {
    public func from(amount : Nat, currency : Text, description : Text) : Price {
      { amount; currency; description };
    };
  };

  type ProductTier = {
    id : Nat;
    name : Text;
    description : Text;
    price : Price;
    discount : Nat;
  };

  module ProductTier {
    public func compare(t1 : ProductTier, t2 : ProductTier) : Order.Order {
      Nat.compare(t1.id, t2.id);
    };
  };

  type Testimonial = {
    name : Text;
    role : Text;
    quote : Text;
    rating : Nat;
  };

  module Testimonial {
    public func compare(t1 : Testimonial, t2 : Testimonial) : Order.Order {
      Text.compare(t1.name, t2.name);
    };
  };

  type Faq = {
    question : Text;
    answer : Text;
  };

  module Faq {
    public func compare(f1 : Faq, f2 : Faq) : Order.Order {
      Text.compare(f1.question, f2.question);
    };
  };

  let productTiers : [ProductTier] = [
    {
      id = 0;
      name = "Single Sachet";
      description = "One sachet of Wellcore Booster";
      price = Price.from(57, "INR", "Single sachet");
      discount = 0;
    },
    {
      id = 1;
      name = "Pack of 5";
      description = "Five sachets with 10% discount";
      price = Price.from(258, "INR", "5 sachets with 10% discount (285 - 27)");
      discount = 10;
    },
    {
      id = 2;
      name = "Pack of 10";
      description = "Ten sachets with 10% discount";
      price = Price.from(513, "INR", "10 sachets with 10% discount (570 - 57)");
      discount = 10;
    },
  ];

  let testimonials : [Testimonial] = [
    {
      name = "Rohit Sharma";
      role = "Software Engineer";
      quote = "Wellcore Booster helps me get through long code reviews. Flavor is great too!";
      rating = 5;
    },
    {
      name = "Priya Mehra";
      role = "Marketing Manager";
      quote = "Noticed a big difference in my post-lunch energy levels. Highly recommended.";
      rating = 4;
    },
    {
      name = "Anjali Singh";
      role = "MBA Student";
      quote = "Perfect for study sessions. Packs easily into my bag. Subtle vanilla taste is awesome!";
      rating = 5;
    },
    {
      name = "Amit Verma";
      role = "Sales Executive";
      quote = "No jittery feeling like other products. Helps keep my focus during client calls.";
      rating = 5;
    },
    {
      name = "Sakshi Pandey";
      role = "Content Creator";
      quote = "Love that it's all natural. Wish the effects lasted a bit longer, but overall great product! ";
      rating = 4;
    },
  ];

  let faqs : [Faq] = [
    {
      question = "What is WellCore Booster?";
      answer = "It's a premium energy supplement designed to help busy professionals and students improve focus and productivity. ";
    },
    {
      question = "What are the main ingredients?";
      answer = "Contains natural caffeine from green tea, L-theanine, vitamin B12 and electrolytes. Also has natural vanilla flavor. ";
    },
    {
      question = "How do I use it?";
      answer = "Dissolve one sachet in 200ml of water. Best consumed in the morning or early afternoon for optimal results.";
    },
    {
      question = "Is it safe for daily use?";
      answer = "Yes, all ingredients are safe for daily consumption. We recommend not exceeding two sachets per day.";
    },
    {
      question = "Is it suitable for vegetarians?";
      answer = "Absolutely! All ingredients are plant-based. Product is also gluten-free and non-GMO.";
    },
    {
      question = "When will I receive my order?";
      answer = "Orders within India typically arrive in 3-5 business days. You’ll receive a tracking link via email.";
    },
    {
      question = "What if I don’t like the taste?";
      answer = "We offer a 30-day satisfaction guarantee. If you’re not happy with the product, we’ll provide a full refund.";
    },
    {
      question = "Can I take it with other supplements?";
      answer = "Yes, WellCore Booster can safely be used alongside other vitamins and supplements. Consult your doctor if you have specific health concerns.";
    },
  ];

  let subscribers = Set.empty<Text>();

  public query ({ caller }) func getProductTiers() : async [ProductTier] {
    productTiers.sort();
  };

  public query ({ caller }) func getTestimonials() : async [Testimonial] {
    testimonials.sort();
  };

  public query ({ caller }) func getFaqs() : async [Faq] {
    faqs.sort();
  };

  public query ({ caller }) func isSubscribed(email : Text) : async Bool {
    subscribers.contains(email);
  };

  public query ({ caller }) func getAllSubscribers(adminId : Principal) : async [Text] {
    if (adminId.isAnonymous()) {
      Runtime.trap("Unauthorized: Only admin can access all subscribers.");
    };
    subscribers.values().toArray();
  };

  public shared ({ caller }) func subscribeEmail(email : Text) : async Text {
    if (subscribers.contains(email)) {
      Runtime.trap("Already subscribed");
    };
    subscribers.add(email);
    "Subscribed successfully";
  };
};
