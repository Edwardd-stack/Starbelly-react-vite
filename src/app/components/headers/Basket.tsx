import { useState, type MouseEvent } from "react";
import { useTranslation } from "react-i18next";
import { Badge, Box, ClickAwayListener, Grow, IconButton, Paper, Popper } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { MdAdd, MdClose, MdRemove, MdShoppingBasket } from "react-icons/md";
import { LuShoppingBasket } from "react-icons/lu";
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
  const { t } = useTranslation();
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
      sweetTopSmallSuccessAlert(t("basket.created"));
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
        onClick={(e: MouseEvent<HTMLButtonElement>) => setAnchorEl(anchorEl ? null : e.currentTarget)}
        className="basket-trigger"
      >
        <Badge badgeContent={count} color="secondary">
          <LuShoppingBasket className="basket-icon" />
        </Badge>
      </IconButton>

      {/* Popper: orqa fon qatlami yo'q — savatcha tugmasi ustida kursor pointer bo'lib qoladi */}
      <Popper
        open={Boolean(anchorEl)}
        anchorEl={anchorEl}
        placement="bottom-end"
        transition
        className="basket-popper"
        modifiers={[{ name: "preventOverflow", options: { padding: 12 } }]}
      >
        {({ TransitionProps }) => (
          <Grow {...TransitionProps} style={{ transformOrigin: "right top" }}>
            <Paper className="basket-paper">
              <ClickAwayListener
                onClickAway={(e) => {
                  if (anchorEl?.contains(e.target as Node)) return;
                  setAnchorEl(null);
                }}
              >
                <div className="basket-frame">
                  <div className="basket-head">
                    <h4>{t("basket.title")}</h4>
                    {cartItems.length > 0 && (
                      <button className="basket-clear" onClick={onDeleteAll}>
                        {t("basket.clear")}
                      </button>
                    )}
                  </div>

                  {!cartItems.length ? (
                    <div className="basket-empty">
                      <MdShoppingBasket />
                      <p>{t("basket.empty")}</p>
                      <button
                        onClick={() => {
                          setAnchorEl(null);
                          navigate("/menu");
                        }}
                      >
                        {t("basket.browse")}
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
                          {t("basket.freeHint", { amount: formatWon(left) })}
                          <span style={{ width: `${Math.min((itemsPrice / ORDER_RULES.FREE_DELIVERY_FROM) * 100, 100)}%` }} />
                        </div>
                      )}

                      <div className="basket-summary">
                        <div>
                          <span>{t("basket.items")}</span>
                          <b>{formatWon(itemsPrice)}</b>
                        </div>
                        <div>
                          <span>{t("basket.delivery")}</span>
                          <b>{delivery ? formatWon(delivery) : t("basket.free")}</b>
                        </div>
                        <div className="basket-total">
                          <span>{t("basket.total")}</span>
                          <b>{formatWon(itemsPrice + delivery)}</b>
                        </div>
                      </div>

                      <button className="basket-order-btn" onClick={proceedOrder} disabled={loading}>
                        {authMember ? t("basket.order") : t("basket.loginToOrder")}
                      </button>
                    </>
                  )}
                </div>
              </ClickAwayListener>
            </Paper>
          </Grow>
        )}
      </Popper>
    </Box>
  );
}
