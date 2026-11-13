import { useState, type MouseEvent } from "react";
import { Badge, Box, IconButton, Menu } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { MdAdd, MdClose, MdRemove, MdShoppingBasket } from "react-icons/md";
import { useGlobals } from "../../hooks/useGlobals";
import OrderService from "../../services/OrderService";
import type { BasketHandlers } from "../../hooks/useBasket";
import { formatWon, imageUrl, Messages, ORDER_RULES } from "../../../lib/config";
import { sweetErrorHandling, sweetTopSmallSuccessAlert } from "../../../lib/sweetAlert";
import "../../../css/basket.css";

interface BasketProps extends BasketHandlers {
  setLoginOpen: (open: boolean) => void;
}

export default function Basket(props: BasketProps) {
  const { cartItems, onAdd, onRemove, onDelete, onDeleteAll, setLoginOpen } = props;
  const { authMember, setOrderBuilder } = useGlobals();
  const navigate = useNavigate();
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const [loading, setLoading] = useState(false);

  const itemsPrice = cartItems.reduce((sum, item) => sum + item.quantity * item.price, 0);
  const delivery =
    itemsPrice > 0 && itemsPrice < ORDER_RULES.FREE_DELIVERY_FROM ? ORDER_RULES.DELIVERY_FEE : 0;
  const count = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const left = ORDER_RULES.FREE_DELIVERY_FROM - itemsPrice;

  /** HANDLERS **/
  const proceedOrder = async () => {
    try {
      setAnchorEl(null);
      if (!authMember) return setLoginOpen(true);
      if (!cartItems.length) throw new Error(Messages.error4);

      setLoading(true);
      await new OrderService().createOrder(cartItems);
      onDeleteAll();
      setOrderBuilder(new Date());
      sweetTopSmallSuccessAlert("Order created — continue to payment");
      navigate("/orders");
    } catch (err) {
      sweetErrorHandling(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box>
      <IconButton
        aria-label="Basket"
        onClick={(e: MouseEvent<HTMLButtonElement>) => setAnchorEl(e.currentTarget)}
        className="basket-trigger"
      >
        <Badge badgeContent={count} color="secondary">
          <img src="/icons/cart.svg" alt="" />
        </Badge>
      </IconButton>

      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={() => setAnchorEl(null)}
        transformOrigin={{ horizontal: "right", vertical: "top" }}
        anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
        slotProps={{ paper: { className: "basket-paper" } }}
      >
        <div className="basket-frame">
          <div className="basket-head">
            <h4>Your basket</h4>
            {cartItems.length > 0 && (
              <button className="basket-clear" onClick={onDeleteAll}>
                Clear all
              </button>
            )}
          </div>

          {!cartItems.length ? (
            <div className="basket-empty">
              <MdShoppingBasket />
              <p>Basket is empty</p>
              <button
                onClick={() => {
                  setAnchorEl(null);
                  navigate("/menu");
                }}
              >
                Browse menu
              </button>
            </div>
          ) : (
            <>
              <div className="basket-list">
                {cartItems.map((item) => (
                  <div className="basket-item" key={item._id}>
                    <img src={imageUrl(item.image)} alt={item.name} />
                    <div className="basket-item-info">
                      <span className="basket-item-name">{item.name}</span>
                      <span className="basket-item-price">{formatWon(item.price)}</span>
                    </div>
                    <div className="basket-qty">
                      <button onClick={() => onRemove(item)} aria-label="Decrease">
                        <MdRemove />
                      </button>
                      <span>{item.quantity}</span>
                      <button onClick={() => onAdd({ ...item, quantity: 1 })} aria-label="Increase">
                        <MdAdd />
                      </button>
                    </div>
                    <button className="basket-remove" onClick={() => onDelete(item)} aria-label="Remove">
                      <MdClose />
                    </button>
                  </div>
                ))}
              </div>

              {left > 0 && (
                <div className="basket-delivery-hint">
                  Add {formatWon(left)} more for free delivery
                  <span style={{ width: `${Math.min((itemsPrice / ORDER_RULES.FREE_DELIVERY_FROM) * 100, 100)}%` }} />
                </div>
              )}

              <div className="basket-summary">
                <div>
                  <span>Items</span>
                  <b>{formatWon(itemsPrice)}</b>
                </div>
                <div>
                  <span>Delivery</span>
                  <b>{delivery ? formatWon(delivery) : "Free"}</b>
                </div>
                <div className="basket-total">
                  <span>Total</span>
                  <b>{formatWon(itemsPrice + delivery)}</b>
                </div>
              </div>

              <button className="basket-order-btn" onClick={proceedOrder} disabled={loading}>
                {authMember ? "Place order" : "Login to order"}
              </button>
            </>
          )}
        </div>
      </Menu>
    </Box>
  );
}
