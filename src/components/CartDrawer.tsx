import { useState, useEffect } from "react";
import { ShoppingCart, Plus, Minus, Trash2, Heart } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetFooter,
} from "@/components/ui/sheet";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

export const CartDrawer = () => {
  const { isCartOpen, setIsCartOpen, items, updateQuantity, removeFromCart, cartTotal, clearCart } = useCart();
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [customerName, setCustomerName] = useState("");
  const [isFirstTime, setIsFirstTime] = useState(true);
  const [showThankYou, setShowThankYou] = useState(false);

  useEffect(() => {
    if (isCartOpen) {
      setIsCheckingOut(false);
      const hasPurchased = localStorage.getItem("hasPurchased");
      setIsFirstTime(!hasPurchased);
    }
  }, [isCartOpen]);

  const discount = isFirstTime ? cartTotal * 0.10 : 0;
  const grandTotal = cartTotal - discount;

  const handlePlaceOrder = () => {
    if (!customerName.trim()) return;
    localStorage.setItem("hasPurchased", "true");
    setShowThankYou(true);
    clearCart();
  };

  const handleCloseThankYou = () => {
    setShowThankYou(false);
    setIsCartOpen(false);
    setCustomerName("");
  };

  return (
    <>
    <Sheet open={isCartOpen} onOpenChange={setIsCartOpen}>
      <SheetContent
        className="flex flex-col w-full sm:max-w-md border-none"
        style={{
          background: 'linear-gradient(180deg, rgba(245,237,232,0.92) 0%, rgba(242,232,226,0.94) 40%, rgba(248,242,238,0.92) 100%)',
          backdropFilter: 'blur(32px) saturate(1.5) brightness(1.06)',
          WebkitBackdropFilter: 'blur(32px) saturate(1.5) brightness(1.06)',
          boxShadow: '-12px 0 48px rgba(180,150,138,0.1), inset 1px 0 0 rgba(255,248,244,0.5)',
        }}
      >
        <SheetHeader className="mb-6">
          <SheetTitle className="font-heading text-3xl font-light text-foreground flex items-center gap-3">
            <div className="w-10 h-10 rounded-full flex items-center justify-center liquid-glass-tag">
              <ShoppingCart size={20} strokeWidth={1.5} className="text-[#8a4f58]" />
            </div>
            Your Cart
          </SheetTitle>
        </SheetHeader>

        {!isCheckingOut ? (
          <>
            <div className="flex-1 overflow-y-auto space-y-4 pr-2">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center space-y-4 text-muted-foreground">
                  <div className="w-20 h-20 rounded-full liquid-glass flex items-center justify-center">
                    <ShoppingCart size={36} strokeWidth={1} className="text-[#C9A598]/50" />
                  </div>
                  <p className="font-body text-base">Your cart is blooming empty.</p>
                </div>
              ) : (
                items.map((item) => (
                  <div key={item.id} className="flex gap-4 p-3 liquid-glass rounded-[20px] items-center">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-20 h-20 object-cover rounded-[12px]"
                    />
                    <div className="flex-1 space-y-1">
                      <h4 className="font-body font-medium text-foreground">{item.name}</h4>
                      <p className="font-body text-sm text-[#8a4f58] font-semibold">₹{item.price}</p>
                      
                      <div className="flex items-center gap-3 mt-2">
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="w-7 h-7 rounded-full liquid-glass-tag flex items-center justify-center text-foreground/70 hover:text-foreground transition-colors"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="font-body text-sm font-medium w-4 text-center">{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="w-7 h-7 rounded-full liquid-glass-tag flex items-center justify-center text-foreground/70 hover:text-foreground transition-colors"
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="p-2 text-foreground/40 hover:text-destructive transition-colors mr-2"
                    >
                      <Trash2 size={20} strokeWidth={1.5} />
                    </button>
                  </div>
                ))
              )}
            </div>

            {items.length > 0 && (
              <SheetFooter className="mt-auto pt-6" style={{ borderTop: '1px solid rgba(212,184,173,0.2)' }}>
                <div className="w-full space-y-4">
                  <div className="flex justify-between items-center text-lg">
                    <span className="font-body text-muted-foreground">Total</span>
                    <span className="font-heading text-2xl font-medium">₹{cartTotal.toFixed(2)}</span>
                  </div>
                  <button
                    onClick={() => setIsCheckingOut(true)}
                    className="w-full py-4 liquid-glass-btn liquid-caustic rounded-full font-body tracking-wider uppercase text-sm font-medium"
                  >
                    <span className="relative z-[2]">Proceed to Checkout</span>
                  </button>
                </div>
              </SheetFooter>
            )}
          </>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto space-y-6 pr-2">
               <div className="space-y-4 pt-2">
                 <div>
                   <label className="text-sm font-medium leading-none text-foreground mb-3 block">Your Name</label>
                   <input
                     value={customerName}
                     onChange={(e) => setCustomerName(e.target.value)}
                     placeholder="Enter your beautiful name..."
                     className="liquid-glass-input flex h-12 w-full rounded-full px-4 py-2 text-sm"
                   />
                 </div>
                 <div className="liquid-glass-strong p-5 rounded-[20px] space-y-4">
                   <h4 className="font-heading font-medium text-foreground text-xl mb-1">Order Summary</h4>
                   <div className="flex justify-between items-center text-sm font-body">
                     <span className="text-muted-foreground">Subtotal</span>
                     <span className="font-medium">₹{cartTotal.toFixed(2)}</span>
                   </div>
                   {isFirstTime && (
                     <div className="flex justify-between items-center text-sm font-body text-[#8a4f58] font-medium">
                       <span>First Bloom Discount (10% Off)</span>
                       <span>-₹{discount.toFixed(2)}</span>
                     </div>
                   )}
                   <div className="pt-4 flex justify-between items-center mt-2" style={{ borderTop: '1px solid rgba(212,184,173,0.2)' }}>
                     <span className="font-body text-foreground font-medium">Grand Total</span>
                     <span className="font-heading text-3xl font-medium text-[#8a4f58]">₹{grandTotal.toFixed(2)}</span>
                   </div>
                 </div>
               </div>
            </div>

            <SheetFooter className="mt-auto pt-6" style={{ borderTop: '1px solid rgba(212,184,173,0.2)' }}>
              <div className="w-full space-y-3 flex flex-col">
                <button 
                  onClick={handlePlaceOrder}
                  disabled={!customerName.trim()}
                  className="w-full py-4 liquid-glass-btn liquid-caustic rounded-full font-body tracking-wider uppercase text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <span className="relative z-[2]">Place Order</span>
                </button>
                <button 
                  onClick={() => setIsCheckingOut(false)}
                  className="w-full py-3 text-muted-foreground hover:text-foreground text-sm font-medium transition-all rounded-full liquid-glass-subtle hover:bg-white/20"
                >
                  Back to Cart
                </button>
              </div>
            </SheetFooter>
          </>
        )}
      </SheetContent>
    </Sheet>

    <Dialog open={showThankYou} onOpenChange={handleCloseThankYou}>
      <DialogContent
        className="sm:max-w-md text-center border-none rounded-3xl p-8"
        style={{
          background: 'linear-gradient(145deg, rgba(245,237,232,0.94), rgba(255,252,250,0.85), rgba(242,232,226,0.94))',
          backdropFilter: 'blur(32px) saturate(1.5) brightness(1.08)',
          WebkitBackdropFilter: 'blur(32px) saturate(1.5) brightness(1.08)',
          border: '1px solid rgba(255,248,244,0.6)',
          boxShadow: '0 25px 60px rgba(180,150,138,0.12), inset 0 2px 0 rgba(255,255,255,0.7)',
        }}
      >
        <DialogHeader>
          <div className="mx-auto w-20 h-20 rounded-full flex items-center justify-center mb-4 liquid-glass"
          >
            <Heart size={36} className="text-[#D4A0A0] fill-[#D4A0A0]" />
          </div>
          <DialogTitle className="font-heading text-4xl font-light text-foreground mb-2 text-center w-full">
            Thank you, {customerName}!
          </DialogTitle>
          <DialogDescription className="font-body text-base text-muted-foreground mt-4 text-center">
            We have received your beautiful order from AJ Flower Shop. <br/><br/>
            Your delicate blooms are being carefully hand-picked and arranged. We hope they bring joy to your day.
            <br/><br/>
            <span className="font-medium text-foreground">Please visit us again!</span>
          </DialogDescription>
        </DialogHeader>
        <DialogFooter className="sm:justify-center mt-6">
          <Button
            onClick={handleCloseThankYou}
            className="liquid-glass-btn text-white rounded-full px-8 py-6 font-body tracking-wider uppercase text-sm font-medium border-none"
          >
            Continue Shopping
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
    </>
  );
};
