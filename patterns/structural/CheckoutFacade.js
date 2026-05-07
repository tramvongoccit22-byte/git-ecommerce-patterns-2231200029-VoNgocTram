import { InventoryService } from '../../services/InventoryService.js';
import { PaymentService } from '../../services/PaymentService.js';
import { ShippingService } from '../../services/ShippingService.js';

class CheckoutFacade {
    constructor() {
        this.inventoryService = new InventoryService();
        this.paymentService = new PaymentService();
        this.shippingService = new ShippingService();
    }

    placeOrder(orderDetails) {
        console.log("--- Starting Facade Order Process ---");

        // 1. Check if all products are in stock
        const isStockAvailable = this.inventoryService.checkStock(orderDetails.productIds);
        
        if (!isStockAvailable) {
            console.log("Order Failed: Some items are out of stock.");
            return { success: false, reason: "Inventory Issue" };
        }
        console.log("Step 1: Inventory check passed.");

        // 2. Process the payment
        // Assuming orderDetails contains a total property or calculating a dummy total
        const total = orderDetails.total || 100; 
        const isPaymentSuccessful = this.paymentService.processPayment(orderDetails.userId, total);

        if (!isPaymentSuccessful) {
            console.log("Order Failed: Payment declined.");
            return { success: false, reason: "Payment Issue" };
        }
        console.log("Step 2: Payment processed successfully.");

        // 3. Arrange shipping
        const shippingTrackingId = this.shippingService.arrangeShipping(orderDetails.userId, orderDetails.shippingInfo);

        if (!shippingTrackingId) {
            console.log("Order Failed: Could not arrange shipping.");
            return { success: false, reason: "Shipping Issue" };
        }
        console.log(`Step 3: Shipping arranged. Tracking ID: ${shippingTrackingId}`);

        // 4. Log the final success
        console.log("--- Facade Order Process Completed Successfully ---");
        return { success: true, trackingId: shippingTrackingId };
    }
}

export { CheckoutFacade };