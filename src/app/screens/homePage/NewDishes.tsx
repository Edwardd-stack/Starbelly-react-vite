import { Container } from "@mui/material";
import { IoArrowForward } from "react-icons/io5";
import { LuUtensils } from "react-icons/lu";
import { PiSparkleFill } from "react-icons/pi";
import Divider from "../../components/divider";

// Vaqtincha ma'lumot. 06-bosqichda backenddan keladi:
// productService.getProducts({ order: "createdAt", limit: 4 })
interface NewDish {
  _id: string;
  productName: string;
  productDesc: string;
  productPrice: number;
  productImage: string;
}

const NEW_DISHES: NewDish[] = [
  { _id: "n1", productName: "Truffle Burger", productDesc: "Brioche bun, wagyu beef, truffle mayo, aged cheddar", productPrice: 17, productImage: "/img/smoky-burger.webp" },
  { _id: "n2", productName: "Poke Bowl", productDesc: "Brown rice, chicken, corn, avocado, chili", productPrice: 12, productImage: "/img/veggie-bowl.webp" },
  { _id: "n3", productName: "Sushi Set Deluxe", productDesc: "Salmon, tuna, maki rolls, wakame, ginger", productPrice: 22, productImage: "/img/salmon-sushi.webp" },
  { _id: "n4", productName: "Ragu Tagliatelle", productDesc: "Fresh pasta, slow-cooked beef ragu, basil", productPrice: 15, productImage: "/img/creamy-pasta.webp" },
];

export default function NewDishes() {
  return (
    <section className="new-dishes-frame">
      <Container>
        <div className="new-band">
          {/* Kirish: PopularDishes bilan bir uslubda */}
          <div className="new-intro">
            <div className="new-divider">
              <Divider width="70" height="2" bg="#f5c332" />
              <span className="new-divider-icon">
                <LuUtensils />
              </span>
              <Divider width="70" height="2" bg="#f5c332" />
            </div>
            <p className="new-kicker">Fresh from the kitchen</p>
            <h2 className="new-title">New on the menu</h2>
          </div>

          <div className="new-grid">
            {NEW_DISHES.map((dish) => (
              <div className="new-card" key={dish._id}>
                <span className="new-badge">
                  <PiSparkleFill />
                  NEW
                </span>

                <div className="new-img">
                  <img src={dish.productImage} alt={dish.productName} />
                </div>

                <h3 className="new-name">{dish.productName}</h3>
                <p className="new-desc">{dish.productDesc}</p>

                <div className="new-foot">
                  <span className="new-price">
                    <sup>$</sup>
                    {dish.productPrice}
                  </span>
                  <button className="new-go" aria-label="View dish">
                    <IoArrowForward />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
