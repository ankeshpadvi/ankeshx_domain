# 💰 Payment Setup - Quick Start (Hindi)

## Sabse Pehle Samjho - Payment Flow

```
1. Customer → ₹999 pay karta hai → Razorpay/Stripe
2. Money → Aapke bank account me → 1-2 days me
3. Tum → Reseller account se domain buy karte ho → ₹700
4. Profit → ₹299 tumhara! 🎉
```

## ⚡ Quick Setup (15 Minutes)

### Step 1: Razorpay Account (Recommended)

1. **Sign Up**: https://razorpay.com/
2. **KYC**: Pan card, Aadhar, Bank details
3. **Approval**: 24 hours
4. **Test Keys**: Dashboard se copy karo

```env
RAZORPAY_KEY_ID="rzp_test_xxxxx"
RAZORPAY_KEY_SECRET="xxxxx"
```

### Step 2: Reseller Account

1. **ResellerClub**: https://www.resellerclub.com/
2. **Deposit**: ₹5,000 (Prepaid wallet)
3. **API Keys**: Settings me milega

```env
RESELLER_ID="123456"
RESELLER_API_KEY="xxxxx"
```

### Step 3: Install Package

```bash
npm install razorpay
```

## 💸 Payment Calculation

### Single Domain (.com)

| Item | Amount |
|------|--------|
| Customer pays | ₹999 |
| Payment gateway fee (2%) | -₹20 |
| Domain cost | -₹700 |
| **Your profit** | **₹279** |

### 50 Domains/Month

| Item | Amount |
|------|--------|
| Revenue (50 × ₹999) | ₹49,950 |
| Gateway fees (2%) | -₹999 |
| Domain costs (50 × ₹700) | -₹35,000 |
| **Monthly profit** | **₹13,951** |

### 100 Domains/Month

| Item | Amount |
|------|--------|
| Revenue | ₹99,900 |
| Gateway fees | -₹1,998 |
| Domain costs | -₹70,000 |
| **Monthly profit** | **₹27,902** |

## 🔄 Daily Operations

### Morning (10 mins)
1. Check Razorpay dashboard - Yesterday's payments
2. Check reseller balance - Should be > ₹5,000
3. Process pending orders

### Evening (5 mins)
1. Reconcile: Payments = Domains registered
2. Customer queries
3. Recharge if balance low

## 💳 Payment Methods Your Customers Can Use

### Via Razorpay:
- ✅ **UPI** (Most popular - Google Pay, PhonePe, Paytm)
- ✅ **Debit/Credit Cards** (Visa, Mastercard, Rupay)
- ✅ **Net Banking** (All major banks)
- ✅ **Wallets** (Paytm, PhonePe wallet)
- ✅ **EMI** (For orders > ₹3,000)

### Customer Experience:
```
1. Select domain → Add to cart
2. Checkout → Enter details
3. Choose payment:
   → UPI (Scan QR / Enter ID)
   → Card (Enter details)
   → Net Banking (Select bank)
4. Pay → Instant confirmation
5. Domain registration → Email confirmation
```

## 🏦 Bank Settlement

### Razorpay:
- **T+1 Settlement**: Payment today → Bank account tomorrow
- **Instant Settlement**: Available for ₹100 fee (optional)
- **Holiday Rule**: Payment Friday → Bank Monday

### Example Timeline:
```
Monday 10 AM: Customer pays ₹999
Tuesday 9 AM: ₹979 in your bank (₹999 - 2% fee)
```

## 📊 Smart Money Management

### Reseller Account Balance Strategy

**Option 1: Safe Mode** (Recommended for beginners)
- Keep ₹10,000 balance always
- Recharge when < ₹5,000
- Auto-recharge setup

**Option 2: Lean Mode** (When experienced)
- Keep ₹5,000 balance
- Daily monitoring
- Quick recharge access

### Recharge Schedule

**Weekly Sales < 20 domains:**
- Recharge: Once a week
- Amount: ₹5,000

**Weekly Sales 20-50 domains:**
- Recharge: 2 times a week
- Amount: ₹10,000

**Weekly Sales > 50 domains:**
- Recharge: Daily
- Amount: ₹15,000
- Consider auto-recharge

## ⚠️ Common Issues & Solutions

### Issue 1: Payment Success but Domain Not Registered

**Reason**: Low reseller balance

**Solution**:
1. Check reseller balance
2. Recharge immediately
3. Process pending order
4. Set low balance alert

### Issue 2: Payment Gateway Down

**Reason**: Technical issue

**Solution**:
1. Show maintenance message
2. Collect orders via email
3. Process manually
4. Refund if needed

### Issue 3: Customer Says Payment Deducted But Order Failed

**Solution**:
1. Check payment gateway dashboard
2. Find transaction ID
3. If payment success → Process order
4. If payment failed → Money auto-refunds in 5-7 days

## 🎯 First Week Strategy

### Day 1-2: Setup
- [x] Razorpay account
- [x] Reseller account
- [x] Add ₹5,000 to reseller
- [x] Test payment flow

### Day 3-4: Testing
- [ ] Test with test card
- [ ] Complete full flow
- [ ] Verify domain registers
- [ ] Test refund

### Day 5-7: Launch
- [ ] Soft launch
- [ ] Test with friends
- [ ] Monitor closely
- [ ] Fix bugs

## 💡 Pro Tips

### Tip 1: Keep 20% Buffer
```
Monthly expected sales: ₹50,000
Keep in reseller: ₹10,000 (20%)
```

### Tip 2: Daily Reconciliation
```
Spreadsheet:
Date | Orders | Payments | Domains | Balance
```

### Tip 3: Weekend Planning
```
Friday evening: Check balance
If < ₹10,000: Recharge
(Banks closed on weekend)
```

### Tip 4: Festival Season
```
High sales expected?
Recharge extra in advance
Keep 2x normal balance
```

## 📞 Emergency Contacts

### Payment Issues:
**Razorpay Support**
- Email: support@razorpay.com
- Phone: 1800-1234-5678
- Chat: Dashboard

### Domain Issues:
**ResellerClub Support**
- Email: support@resellerclub.com
- Phone: +91-22-XXXX-XXXX
- Time: 24x7

## 🚀 Scale Checklist

**When you reach 100 domains/month:**
- [ ] Upgrade to auto-recharge
- [ ] Accounting software
- [ ] Hire support staff
- [ ] Multiple payment options

**When you reach 500 domains/month:**
- [ ] Dedicated payment team
- [ ] Multiple reseller accounts
- [ ] Advanced analytics
- [ ] Business expansion

## 📈 Monthly Financial Report Template

```
Month: January 2026

Revenue
━━━━━━━━━━━━━━━━━━━━━
Domains sold: 100
Average price: ₹999
Total revenue: ₹99,900

Costs
━━━━━━━━━━━━━━━━━━━━━
Payment gateway (2%): -₹1,998
Domain costs: -₹70,000
Operating costs: -₹5,000
Total costs: -₹76,998

Profit
━━━━━━━━━━━━━━━━━━━━━
Gross profit: ₹27,902
Net profit margin: 28%

Cash Flow
━━━━━━━━━━━━━━━━━━━━━
Opening balance: ₹10,000
Money in: ₹97,902 (₹99,900 - fees)
Money out: -₹70,000
Closing balance: ₹37,902
```

## ✅ Go-Live Checklist

### Payment Gateway
- [ ] Account approved
- [ ] KYC completed
- [ ] Test mode working
- [ ] Live keys obtained
- [ ] Bank account linked
- [ ] Webhooks configured
- [ ] Test transaction done
- [ ] Refund process tested

### Reseller Account
- [ ] Account approved
- [ ] ₹5,000 added
- [ ] API keys working
- [ ] Test domain registered
- [ ] Support contact saved
- [ ] Auto-recharge setup (optional)

### Legal & Compliance
- [ ] Terms & conditions
- [ ] Privacy policy
- [ ] Refund policy
- [ ] GST registration (if needed)
- [ ] Invoice system

### Operations
- [ ] Daily checklist ready
- [ ] Excel sheet for tracking
- [ ] Customer support email
- [ ] Backup plan

---

## 🎉 Ready to Accept Payments!

**Total Time**: 2-3 days for complete setup
**Total Investment**: ₹5,000-7,000
- Reseller deposit: ₹5,000
- Testing budget: ₹1,000-2,000

**First Month Target**: 20-50 domains
**Expected Profit**: ₹5,000-15,000

**Start karo aur grow karo! 💪**

Need help? Refer to PAYMENT_SETUP.md for detailed guide.
