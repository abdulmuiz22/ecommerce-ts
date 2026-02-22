import dayjs from "dayjs";
import axios from "axios";
import { formatMoney } from "../../utils/money";

export function DeliveryOptions({cartItem, deliveryOptions, loadCart}) {
    return (
        <>
            <div className="delivery-options">
                <div className="delivery-options-title">
                    Choose a delivery option:
                </div>
                {deliveryOptions.map((deliveryOption) => {
                    let priseString = 'FREE Shiping';

                    if (deliveryOption.priceCents > 0) {
                        priseString = `${formatMoney(deliveryOption.priceCents)} - Shiping`
                    }

                    const updateDeliveryOption = async () => {
                        await axios.put(`/api/cart-items/${cartItem.productId}`, {
                            deliveryOptionId: deliveryOption.id
                        });
                        await loadCart();
                    };
                    return (
                        <>
                            <div key={deliveryOption.id} className="delivery-option" onClick={updateDeliveryOption}>
                                <input type="radio"
                                    checked={deliveryOption.id === cartItem.deliveryOptionId}
                                    onChange={() => {}}
                                    className="delivery-option-input"
                                    name={`delivery-option-${cartItem.productId}`} />
                                <div>
                                    <div className="delivery-option-date">
                                        {dayjs(deliveryOption.estimatedDeliveryTimeMs).format('dddd, MMMM, D')}
                                    </div>
                                    <div className="delivery-option-price">
                                        {priseString}
                                    </div>
                                </div>
                            </div>
                            
                           
                        </>
                    );
                })}

            </div>
        </>
    );
}