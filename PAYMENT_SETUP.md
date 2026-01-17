# Payment Flow & Gateway Setup

## 💰 Payment Process Kaise Hoti Hai

### Step-by-Step Payment Flow

```
Customer → Your Website → Payment Gateway → Your Bank Account
                ↓
        Domain Registration Request
                ↓
Your Reseller Account Balance → ResellerClub → Domain Registered
```

## 1️⃣ Customer Payment (Input)

### Option A: Razorpay (Recommended for India)

**Why Razorpay?**
- ✅ Indian company
- ✅ UPI, Cards, Net Banking, Wallets
- ✅ Lower fees (2% vs Stripe 3%)
- ✅ INR support
- ✅ Instant settlements

**Setup Process:**

1. **Account Banao**
   - Visit: https://razorpay.com/
   - Sign up → Business account
   - KYC documents submit karo
   - Approval: 24-48 hours

2. **Pricing**
   - Transaction fee: 2% per transaction
   - No setup fee
   - No monthly fee
   - Instant settlements available

3. **Integration**
   ```bash
   npm install razorpay
   ```

4. **Credentials**
   ```env
   RAZORPAY_KEY_ID="rzp_test_xxxxx"
   RAZORPAY_KEY_SECRET="xxxxx"
   RAZORPAY_WEBHOOK_SECRET="xxxxx"
   ```

### Option B: Stripe (Current Setup)

**Already integrated but better for international:**
- Transaction fee: 2.9% + ₹2
- Good for global customers
- Takes 7 days for first payout

### Payment Gateway Comparison

| Feature | Razorpay | Stripe | PayU | Instamojo |
|---------|----------|--------|------|-----------|
| Setup Fee | Free | Free | Free | Free |
| Transaction Fee | 2% | 2.9%+₹2 | 2% | 2%+₹3 |
| UPI Support | ✅ | ❌ | ✅ | ✅ |
| Settlement | Same day | 7 days | 2 days | 3 days |
| KYC Required | Yes | Yes | Yes | Easy |
| Best For | India | Global | India | Beginners |

## 2️⃣ Reseller Payment (Output)

### How it Works:

1. **Prepaid Model** (Recommended)
   ```
   Step 1: Add money to reseller account (₹10,000)
   Step 2: Customer buys domain (₹999)
   Step 3: Domain registers automatically
   Step 4: Amount deducted from your balance (₹700)
   Step 5: Your profit: ₹299
   ```

2. **Postpaid Model** (For established businesses)
   - Credit limit: ₹50,000-5,00,000
   - Monthly invoice
   - Interest on late payment

### Reseller Account Recharge

**ResellerClub:**
```
Login → Billing → Add Funds
- Net Banking
- Credit/Debit Card  
- UPI
- Bank Transfer
```

**Minimum Balance:** Keep ₹5,000-10,000 always

## 💡 Smart Money Management

### Pricing Strategy

```javascript
// Example for .com domain
Customer pays: ₹999
Your cost: ₹700
Payment gateway fee (2%): ₹20
Your net profit: ₹279
Profit margin: 28%
```

### Break-Even Calculation

```
Customer Payment: ₹999
Gateway Fee (2%): -₹20
Domain Cost: -₹700
GST (if applicable): -₹36 (18% on ₹200 profit)
━━━━━━━━━━━━━━━━━━━━━━━
Net Profit: ₹243
```

### Monthly Cash Flow Example

**Assumptions:**
- 100 domains sold @ ₹999 average
- Average cost @ ₹700

```
Revenue: ₹99,900
Gateway fees: -₹1,998 (2%)
Domain costs: -₹70,000
━━━━━━━━━━━━━━━━━━━━━━━━━━━
Gross Profit: ₹27,902
Operating costs: -₹5,000
━━━━━━━━━━━━━━━━━━━━━━━━━━━
Net Profit: ₹22,902
```

## 🔄 Automated Payment Flow

### Order Processing Flow

```javascript
1. Customer adds domain to cart
2. Clicks "Checkout"
3. Enters payment details
4. Payment gateway processes
   ↓
   Success? 
   ↓
5. Payment confirmed (Webhook)
6. Check reseller balance
   ↓
   Sufficient?
   ↓
7. Register domain via API
8. Send confirmation email
9. Update order status
```

### If Payment Fails

```
1. Show error message
2. Don't process order
3. Send email notification
4. Allow retry
```

### If Reseller Balance Low

```
1. Hold order temporarily
2. Send alert to admin
3. Recharge reseller account
4. Process pending orders
```

## ⚙️ Setup Instructions

### For Razorpay (Recommended)

**1. Install Package**
```bash
npm install razorpay
```

**2. Add to .env**
```env
# Razorpay Configuration
RAZORPAY_KEY_ID="rzp_test_xxxx"
RAZORPAY_KEY_SECRET="your_secret"
RAZORPAY_WEBHOOK_SECRET="webhook_secret"
NEXT_PUBLIC_RAZORPAY_KEY_ID="rzp_test_xxxx"

# For Production
# RAZORPAY_KEY_ID="rzp_live_xxxx"
```

**3. Test Credentials**
```
Test Mode:
Key ID: Available in dashboard
Key Secret: Available in dashboard

Test Cards:
Card: 4111 1111 1111 1111
CVV: Any 3 digits
Expiry: Any future date
```

### For Stripe (Already Setup)

```env
# Current setup - works but 2.9% fee
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY="pk_test_xxxx"
STRIPE_SECRET_KEY="sk_test_xxxx"
STRIPE_WEBHOOK_SECRET="whsec_xxxx"
```

## 📊 Payment Reconciliation

### Daily Tasks

1. **Check Payment Gateway Dashboard**
   - Total received today
   - Failed payments
   - Pending settlements

2. **Check Reseller Account**
   - Current balance
   - Recent deductions
   - Recharge if < ₹5,000

3. **Match Orders**
   - Payments received = Domains registered
   - Handle discrepancies

### Monthly Tasks

1. **Financial Report**
   - Total revenue
   - Total costs
   - Net profit
   - Tax calculations

2. **Reconciliation**
   - Bank statement vs Gateway
   - Gateway vs Orders
   - Pending refunds

## 🚨 Important Points

### Payment Gateway

✅ **DO:**
- Use test mode initially
- Test all payment methods
- Handle webhooks properly
- Store transaction IDs
- Send payment receipts
- Handle refunds gracefully

❌ **DON'T:**
- Go live without testing
- Store card details (PCI compliance)
- Skip webhook verification
- Ignore failed payments

### Reseller Account

✅ **DO:**
- Maintain minimum balance
- Set up auto-recharge
- Monitor balance daily
- Keep backup funds

❌ **DON'T:**
- Let balance go to zero
- Ignore low balance alerts
- Process orders without balance
- Share API credentials

## 💳 Payment Methods Support

### Razorpay Supports:
- ✅ Credit/Debit Cards
- ✅ UPI (Google Pay, PhonePe, Paytm)
- ✅ Net Banking (All major banks)
- ✅ Wallets (Paytm, PhonePe, etc.)
- ✅ EMI options
- ✅ International cards

### Customer Experience:
```
1. Add domain to cart (₹999)
2. Click Checkout
3. Choose payment method:
   → UPI (Most popular)
   → Card
   → Net Banking
4. Complete payment
5. Instant confirmation
```

## 📱 Mobile Payments

**UPI Flow:**
```
1. Customer selects UPI
2. Enters UPI ID / Scans QR
3. Approves on phone
4. Payment confirmed instantly
5. Domain registration starts
```

## 🔐 Security

### Payment Security
- SSL certificate (Must have)
- PCI DSS compliance (Gateway handles)
- 3D Secure for cards
- Webhook signature verification
- Transaction logging

### Data Protection
- Never store card numbers
- Hash sensitive data
- Use environment variables
- Regular security audits
- SSL for all pages

## 📈 Scaling Payment Operations

### When you grow:

**< 100 orders/month:**
- Manual reconciliation OK
- Single payment gateway
- Basic accounting

**100-500 orders/month:**
- Automated reconciliation
- Multiple payment options
- Accounting software

**500+ orders/month:**
- Dedicated payment team
- Advanced analytics
- Auto-recharge for reseller
- Multiple reseller accounts

## 🎯 First Month Strategy

**Week 1:**
1. Setup Razorpay account
2. Complete KYC
3. Test transactions
4. Verify webhooks

**Week 2:**
1. Add ₹5,000 to reseller account
2. Test complete flow
3. Place test orders
4. Verify domain registration

**Week 3:**
1. Soft launch
2. Friends & family
3. Monitor closely
4. Fix issues

**Week 4:**
1. Public launch
2. Marketing
3. Scale carefully
4. Monitor cash flow

## 📞 Support Contacts

**Payment Gateway Issues:**
- Razorpay: support@razorpay.com
- Stripe: support@stripe.com

**Reseller Issues:**
- ResellerClub: support@resellerclub.com
- Call: 1800-XXX-XXXX

## ✅ Pre-Launch Checklist

Payment Setup:
- [ ] Gateway account approved
- [ ] Test mode working
- [ ] Live keys obtained
- [ ] Webhooks configured
- [ ] Refund process tested

Reseller Setup:
- [ ] Account approved
- [ ] ₹5,000+ balance added
- [ ] API credentials working
- [ ] Test domain registered
- [ ] Auto-recharge enabled

Legal:
- [ ] Terms & Conditions
- [ ] Privacy Policy
- [ ] Refund Policy
- [ ] GST registration (if needed)

---

## 🚀 Ready to Accept Payments!

**Total Setup Time: 2-3 days**
**Initial Investment: ₹7,000-10,000**
- Reseller deposit: ₹5,000
- Buffer: ₹2,000-5,000

**Start Small → Scale Fast** 💪
