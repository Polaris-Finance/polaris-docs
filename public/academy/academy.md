# Polaris Academy

> Scenario-based guides that show how the parts of Polaris work together. Each page follows one event through the system. Canonical URL: https://docs.polaris.finance/academy/

## Start here

URL: https://docs.polaris.finance/academy/#start

Once you know the theory behind each mechanism, the Academy lets you practice how they all work together

The Docs explain each part of Polaris on its own page, and they are the best place to look up how a single mechanism works. But this protocol is a system that needs to be understood holistically to make the most of it.

A fee paid by someone swapping pETH ends up raising the floor of every pETH holder, and someone borrowing ETH against their fpETH ends up lowering the cost of minting assets, because the fee goes through the [Fee Router](https://docs.polaris.finance/design/fee-router) and comes out as pETH paid to minters. All of it shapes what you can do with your positions, and the Academy is the place where you can learn more about these connections.

---

## Follow the ETH

URL: https://docs.polaris.finance/academy/#follow-the-eth

The easiest way to understand Polaris is to follow a single deposit around the system. So let's take 15 ETH, see where it goes and how the value it helps create finds its way back.

In the examples ETH trades at $2,000 and pETH at 1.50 ETH, made of a 1.20 ETH floor and a 0.30 ETH premium. All figures are illustrative.

### Starting with the bonding curve

The 15 ETH goes into the bonding curve and comes out as roughly 10 pETH. Each pETH costs about 1.50 ETH, so those 10 pETH are still worth about 15 ETH, less a small swap fee. The ETH stays in the reserve of the bonding curve, which is why every pETH can always be swapped back to ETH, with no need for outside liquidity. That reserve also sets the floor, the minimum amount of ETH behind each pETH. Every fee paid in pETH is burned at the floor, so the floor slowly rises in ETH terms and can never go down, whatever happens to the market price.

The deposit also pushes the pETH price slightly up the curve, and it pays a small swap fee on the way in. Keep an eye on that fee, because it is the first piece of protocol revenue in this story and we'll meet it again later.

### Then it backs a dollar

Now the 10 pETH, worth about $30,000, goes into the USDp market and mints 15,000 USDp. The position starts at a 200% collateral ratio, well above the 115% minimum, and the pETH inside it keeps earning for as long as it stays there.

From here on, the USDp can go anywhere on Ethereum, and part of it will end up in the USDp Earn Pool, where other users deposit it to earn yield and to cover liquidations for the whole market.

### One user’s interest is someone else’s yield

The position pays interest on its 15,000 USDp. That interest is added to its debt and periodically minted as new USDp, which is distributed using the USDp flows, with a portion going to the USDp Earn Pool, sPOLAR stakers and integrators building on top of USDp.

So the cost paid by one minter turns into income for people who put USDp and GOLDp to work in their respective Earn Pools, incentives for external protocols to integrate USDp into their products and sPOLAR stakers who steward the protocol.

### What goes around comes around

At the same time, other users are swapping through the bonding curve, borrowing ETH against fpETH and converting pETH into POLAR. Each of these actions pays a fee, in pETH or, for Floor Loans, in ETH, and all of them go through the [Fee Router](https://docs.polaris.finance/design/fee-router).

The Fee Router does three things in a fixed order, and each one benefits a different group of users.

| Step | What happens | Who benefits |
| --- | --- | --- |
| Burn | The pETH collected as fees is burned at the floor | Every pETH holder, because the floor rises |
| Buy | The ETH released by the burn, together with the ETH fees from Floor Loans, buys newly minted pETH | Every pETH holder, because the spot price rises |
| Distribute | That new pETH goes out through pETH flows over the following weeks | pAsset markets, where minters share it in proportion to their debt, and approved integrations |

### Back where we started

Let's look at the position again. The pETH inside it now has a higher floor behind it, and the position keeps receiving new pETH from the flows over the following weeks. Over the same period, our 15 ETH has backed a USDp mint whose interest became yield for other users, and it has also collected its share of the value created by everyone else using Polaris.

Activity creates fees and interest, and those strengthen pETH. A stronger pETH makes better collateral, which leaves room for more activity, and the cycle can expand again.

---

## Where the yield comes from

URL: https://docs.polaris.finance/academy/#where-the-yield-comes-from

All yield in Polaris is paid by someone doing something inside the protocol. No new tokens are printed to pay for it, so once you know who is paying, you also know when a position is likely to earn more and when it will earn less.

### Two pipes

Value moves through Polaris in two separate pipes, so it helps to keep them apart from the start.

The first one carries the protocol fees, like swap fees on the bonding curve, paid in pETH, or fees on ETH loans against fpETH, paid in ETH. Before paying anyone, it passes through the [Fee Router](https://docs.polaris.finance/design/fee-router), which burns the pETH at the floor and uses the released ETH, together with the ETH fees, to buy new pETH. So this pipe makes pETH stronger first and only then hands out rewards.

The second one carries the interest minters pay in each pAsset market. It never touches the Fee Router and goes straight to the people around that market, starting with its own Earn Pool.

| Pipe | Filled by | Paid in | Goes to |
| --- | --- | --- | --- |
| pETH flows | Bonding curve swaps, ETH loans against fpETH, conversions into POLAR | pETH, after raising the floor | pAsset markets and approved integrations |
| pAsset flows | Interest paid by minters | USDp, GOLDp and future pAssets | The market's Earn Pool, sPOLAR stakers and approved integrations |

### Who pays whom

With the two pipes in mind, every position in Polaris can be traced back to the activity that pays it.

| Position | What it earns | Who pays for it |
| --- | --- | --- |
| pETH | Floor growth, plus any change in the premium | Everyone paying fees in pETH |
| fpETH | Floor growth | Everyone paying fees in pETH |
| Mint position | pETH flows, peg fees and Health Rate (when its leverage is low) | The Fee Router, peg buyers and redeemers, higher-leverage positions |
| Collateral-only positions | Peg fees, Health Rate | Peg buyers and redeemers, higher-leverage positions |
| Earn Pool | Minter interest in the pAsset, liquidation gains in pETH | Minters and liquidated positions |
| sPOLAR | A share of minter interest | Minters |

### Most costs are someone else's income

Look at the table again and you'll notice that inside a market, almost every cost ends up in another user's pocket. The interest a minter pays becomes yield for the Earn Pool and sPOLAR, and the [Health Rate](https://docs.polaris.finance/design/interest-rates#health-rate) paid by a high-leverage position goes to the positions with lower leverage in the same market. Even peg fees, paid by arbitrageurs, end up spread across every open position.

This is also why the cost of minting can be much lower than its headline rate, and in some conditions even negative. A minter pays interest in the pAsset, but receives [pETH flows](https://docs.polaris.finance/architecture/flows) and peg fees in return, and if they also hold sPOLAR, part of their own interest comes back to them.

### Yields that peak at different times

Since every yield comes from a different kind of activity, they don't all grow at the same moment. Some are strongest in calm and busy markets, others show up when prices move sharply or when a market's collateral gets weaker.

| Market conditions | Who earns the most |
| --- | --- |
| Calm and busy | pETH and fpETH from fees, sPOLAR and the Earn Pool from minter interest |
| Growing demand for pETH | vpETH, as the premium expands |
| Active peg arbitrage | Mint and collateral-only positions, from peg fees |
| Sharp price drops | The Earn Pool, from liquidation gains |
| Weakening market backing | Collateral-only and low-leverage positions, from the Health Rate |

Holding more than one position means earning across more than one of these conditions, which makes the overall yield steadier over time.

### Nothing leaks out directly to the team

There is one more thing worth noticing. No fee in Polaris goes to the team or the treasury through a separate stream. The treasury earns only by staking POLAR, like any other holder.

---

## Strategies

URL: https://docs.polaris.finance/academy/#strategies

Every way to use Polaris is also a strategy you can follow step by step. Pick one to see who it is for, how it works with real numbers and everything that can change it once it is open.

### Hold pETH

The simplest way to use Polaris is to swap ETH into pETH and hold it. This way, you own both parts of pETH as one asset, the floor that only ever rises in ETH terms and the volatile premium, and you can swap back to ETH through the bonding curve whenever you want.

#### Swapping in

Let's keep in mind that whatever may happen, 1 pETH will always be equal to 1 fpETH + 1 vpETH. Now, Alice swaps 15 ETH through the bonding curve and receives about 10 pETH. Each pETH is backed by 1.20 ETH of floor, and the other 0.30 ETH is the premium the market pays above it.

| Alice’s 10 pETH | Value |
| --- | --- |
| Floor fpETH | 12 ETH |
| Premium vpETH | 3 ETH |
| Total pETH | 15 ETH |

#### What makes it grow

Every fee paid in pETH goes through the Fee Router, which burns it at the floor and uses the released ETH to buy pETH back on the curve. So protocol activity raises the floor, which can never go down in ETH terms, and adds demand to the market price. The premium also grows when more ETH enters the bonding curve.

| Scenario | One pETH | Alice’s 10 pETH | Change in ETH |
| --- | --- | --- | --- |
| Polaris grows, floor 1.30 and premium 0.50 | 1.80 ETH | 18 ETH | +20% |
| ETH leaves the curve, premium down to 0.15 | 1.35 ETH | 13.5 ETH | −10% |
| Worst case, the premium disappears | 1.20 ETH | 12 ETH | −20% |

In ETH terms the downside is limited to the premium, and that limit gets smaller as fees keep raising the floor. That worst case is also the extreme: only the very last pETH sold back to the curve would go at the floor, and everyone who exits before it receives more. In dollars, pETH also follows ETH, and in a sharp drop it can move a bit more or a bit less depending on how users react. How Polaris absorbs an ETH drop shows how big that move can be.

#### Splitting and swapping out

If Alice wants the floor without the premium, or the premium without the floor, she can split her pETH into fpETH and vpETH at any time and merge them back later, without any fees.

Also, Alice can swap back to ETH through the bonding curve whenever she wants, with no external liquidity needed. The swap pays a fee, and that fee goes through the Fee Router like every other pETH-based one, so even an exit slightly raises the floor for the holders who stay.

### Holding and borrowing with fpETH

Splitting pETH gives you fpETH, the floor component whose value in ETH can only go up. You can hold it as a steady source of ETH yield, and use it to borrow more ETH from the bonding curve reserve without ever being liquidated.

#### Splitting pETH

Bob splits 10 pETH into 10 fpETH and 10 vpETH. With the floor at 1.20 ETH, his fpETH is worth 12 ETH and grows every time fees are burned. The vpETH carries the premium, and he can keep it, sell it or use it as a volatility hedge.

#### Holding fpETH like an LST

|  | A liquid staking token | fpETH |
| --- | --- | --- |
| Where the yield comes from | Validator rewards | Activity inside Polaris |
| As more ETH joins | Rewards are shared by more stakers | More activity speeds up floor growth |
| Value in ETH | Can lose ETH to slashing and trade at a discount to ETH | Backed by a floor that never goes down in ETH, and discounts can be arbitraged |
| Borrowing ETH against it | Below 100% of its value, with liquidation risk | 100% of the floor value, never liquidated |
| Getting back to ETH | A withdrawal queue, or selling on the market | No queue: borrow the full floor value in ETH with a Floor Loan at any time, or merge with vpETH and sell back to the curve |

fpETH also trades on secondary markets, where its price can sit above the floor, as buyers pay upfront for future floor growth. It shouldn't trade below the floor because anyone holding fpETH can borrow its full floor value with a Floor Loan, so selling below it would simply be a mistake that arbitrage closes.

#### Borrowing ETH against it

Bob opens a [Floor Loan](https://docs.polaris.finance/architecture/reserve-loans) with his 10 fpETH and borrows the full floor value. The 0.05% opening fee is deducted from what he receives.

| Floor Loan | Value |
| --- | --- |
| Collateral fpETH | 12 ETH |
| Borrowed ETH | 12 ETH |
| Opening fee | 0.006 ETH |
| Bob receives | 11.994 ETH |

That ETH is his to use anywhere in DeFi, and his fpETH keeps earning inside the loan. He can also use it to buy more pETH, which is how looping starts.

#### Why it can never be liquidated

Floor Loans are not a lending market. The ETH comes straight from the bonding curve reserve, so there are no lenders to pay and no borrow rate that has to move to keep the market balanced. Opening a loan costs a one-time 0.05% fee, which is there to stop spam. After that, the only ongoing cost is the Growth Fee, a share of the floor growth produced while the loan stays open, so it can never be bigger than the growth and never eats into the collateral.

So no liquidations, ever. Collateral and debt are both in ETH, and the floor behind fpETH can only rise, so the loan can never end up worth less than what was borrowed. Floor Loans also sit outside the rules of pAsset markets, so stress in the USDp or GOLDp market never touches them.

| If the floor rises to 1.32 ETH | Value |
| --- | --- |
| Collateral | 13.2 ETH |
| Growth produced while the loan is open | 1.2 ETH |
| Growth Fee at 10% of the growth, added to the debt | 0.12 ETH |
| Debt | 12.12 ETH |
| Bob’s net gain | 1.08 ETH |

#### What sets the Growth Fee

The Growth Fee is the share of floor growth that the loan pays, and it depends on utilization, meaning how much of the pETH in circulation has its fpETH locked in Floor Loans. When few people borrow, the share is small and borrowing is cheap. When many people borrow, the share grows and extra borrowing slows down, which keeps part of the reserve available. Fees are collected from every borrower whenever anyone opens, increases, repays or closes a loan. They go through the Fee Router, which uses them to buy pETH on the curve and pays that pETH out to minters as pETH flows.

#### Closing the loan

Bob repays the ETH and gets his fpETH back, now worth more ETH than when he started. He can keep holding it, borrow again, or merge it with vpETH and swap the pETH back to ETH.

### Using vpETH

vpETH is the premium part of pETH, the volatile value above its floor. Since the floor doesn’t move with the market, every move in the pETH price lands on vpETH. That makes it a bet on the growth of Polaris, a way to trade the volatility of pETH, a hedging tool, and a source of LP fees in the fpETH/vpETH pool.

#### A bet on growth

Bob splits 10 pETH and keeps the 10 vpETH, worth 3 ETH with the premium at 0.30 ETH. When more ETH enters the bonding curve and demand grows, the premium expands faster than the floor.

| Over six months | Start | End | Change |
| --- | --- | --- | --- |
| Floor fpETH | 1.20 ETH | 1.30 ETH | +8% |
| Premium vpETH | 0.30 ETH | 0.50 ETH | +67% |
| Bob’s 10 vpETH | 3 ETH | 5 ETH | +2 ETH |

If Polaris grows less than expected or ETH leaves the curve, the premium shrinks and vpETH takes the hit, and the floor stays untouched.

#### Trading the volatility of pETH

A 0.075 ETH move in the pETH price is a 5% move for pETH, but a 25% move for vpETH at 0.30 ETH. All the volatility of pETH is concentrated in vpETH, with no liquidation risk for holding it. Traders who expect the premium to shrink can short it on secondary markets.

#### Hedging pETH and mint positions

If Bob holds pETH and wants less volatility, he can split it and sell the vpETH, keeping only the floor. Alice has a USDp mint position, and her collateral has to stay in pETH. She can short vpETH on a secondary market instead, so a drop in the premium is offset by the short and her collateral behaves like the floor in ETH terms.

The ETH/USD hedge on an external venue brings the position close to delta-neutral, earning floor growth and the yield of the position. It needs rebalancing and carries the risks of that venue.

#### Lending vpETH

On the other side of these trades, vpETH holders can lend their tokens to short sellers and earn from it. vpETH also trades on secondary markets, where its price can sit above or below the premium on the bonding curve, depending on what traders expect from it.

### Looping pETH with Floor Loans

Splitting pETH and borrowing against fpETH lets you build a larger pETH position from the same ETH. The larger position has more exposure to the pETH price against ETH and earns more of the yield that builds up in fpETH.

The strategy is a loop. You buy pETH, split it into fpETH and vpETH, borrow ETH against the fpETH, and use that ETH to buy more pETH. You keep the vpETH from every round.

#### Why loop pETH

Bob expects more ETH to enter Polaris as demand for pETH and pAssets grows. If those inflows push the pETH price up against ETH, a larger position benefits more, and the loan stays in ETH. Keeping the vpETH from each round keeps his exposure to the premium across the whole position.

Bob also wants more fpETH yield. More fpETH from the same capital means more floor growth, and this part of the strategy works even if the premium never rises.

As explained in [Floor Loans](https://docs.polaris.finance/architecture/reserve-loans), price moves never liquidate these loans. Bob can hold through swings in the premium, which still change his equity and the value he gets when he exits.

#### Building the position

Bob starts with 15 ETH. Each pETH costs 1.50 ETH and its floor is 1.20 ETH. The example keeps prices constant and leaves out fees and gas, to show how the loop works.

| Step | ETH spent | fpETH | vpETH | ETH debt | ETH left |
| --- | --- | --- | --- | --- | --- |
| Buy and borrow | 15 | 10 | 10 | 12 | 12 |
| Loop 1 | 12 | 18 | 18 | 21.6 | 9.6 |
| Loop 2 | 9.6 | 24.4 | 24.4 | 29.28 | 7.68 |

After two loops Bob holds 24.4 fpETH, 24.4 vpETH and 7.68 ETH, and he owes 29.28 ETH. At unchanged prices his net position is still worth 15 ETH. Looping makes the position bigger, it doesn’t create an instant profit. Each round adds less than the one before, and the position gets closer to 50 fpETH and 50 vpETH against 60 ETH of debt.

#### What the larger position earns

The two examples below start from the theoretical 50 fpETH and 50 vpETH position, close to what Bob reaches after many loops, with pETH at 1.50 ETH and the floor at 1.20 ETH, and compare it with simply buying and splitting 10 pETH.

| Outcome | What changes | NO LOOP | Looped position |
| --- | --- | --- | --- |
| pETH price rises to 1.65 ETH | The premium goes from 0.30 to 0.45 ETH, and the floor doesn't move | +1.5 ETH | +7.5 ETH |
| The floor rises to 1.32 ETH | Each fpETH gains 0.12 ETH, and the premium doesn't move | +1.2 ETH | +6 ETH, before the Growth Fee |

In the first case the looped position is now worth 82.5 ETH, and after the 60 ETH loan Bob has 22.5 ETH of equity: a 7.5 ETH gain on his 15 ETH. Without looping, his position would have gained 1.5 ETH. In the second, his equity grows to 21 ETH before the Growth Fee, compared with 16.2 ETH without looping. The floor growth also gives him more borrowing capacity. He can use it to keep looping, deploy it elsewhere in Polaris or use it anywhere in DeFi, and the fpETH stays in the loan earning as the floor rises. Part of that growth goes to the Growth Fee, and each new borrow pays the opening fee.

#### The role of the floor ratio

The closer the floor is to the pETH price, the more ETH you can borrow and reuse after each purchase. Under the same simplified assumptions, the theoretical limit equals initial ETH/(1 - floor ratio), where the floor ratio is the floor of one pETH divided by its price.

| Floor ratio | Theoretical position from 15 ETH |
| --- | --- |
| 50% | 30 ETH |
| 75% | 60 ETH |
| 80% | 75 ETH |
| 90% | 150 ETH |

In practice purchase fees, the opening fee on each borrow, the liquidity available in the reserve and changing prices all affect the result. At some point another round adds too little exposure to justify its cost.

#### Utilization keeps looping in balance

The share of floor growth taken by the Growth Fee depends on utilization, meaning how much of the pETH in circulation has its fpETH locked in Floor Loans. When the reserve is lightly used, each extra round is cheap and looping is attractive. When many users loop at once, the fee takes a larger share and extra rounds make less sense. Every round also brings ETH into the bonding curve and pays fees to the Fee Router, so looping feeds the same floor it earns from.

#### Holding and closing the position

Bob now earns more fpETH yield, and he also holds more vpETH, so moves in the premium have a bigger effect on his equity. But the loan is never liquidated, so Bob can hold through the drop.

| If the premium falls from 0.30 to 0.15 ETH | Value |
| --- | --- |
| 50 fpETH at 1.20 ETH | 60 ETH |
| 50 vpETH at 0.15 ETH | 7.5 ETH |
| Debt | −60 ETH |
| Equity before costs | 7.5 ETH |

Closing the position works like the loop in reverse. Bob repays part of the debt to release some fpETH, merges it with the same amount of vpETH into pETH and swaps it back to ETH on the curve. That ETH repays the next part of the debt, and so on until the loan is closed. He only needs enough ETH to start the first repayment, and each swap pays a fee.

Bob keeps the vpETH from every round, so the loop also multiplies his exposure to the premium. Someone who only wants the floor side can sell the vpETH along the way and loop fpETH alone. That version gives up any premium upside and relies on vpETH liquidity on secondary markets.

### Minting and managing a position

Minting USDp or GOLDp gives you a pAsset to use anywhere, with your pETH kept as collateral. Unlike a Floor Loan, the debt is in the pAsset you mint, so the position has to stay within that market’s collateral requirements. But the position also takes part in the activity of its market. It receives pETH yield in proportion to its debt, earns fees from peg buys and redemptions, and pays or receives the Health Rate. In exchange, the Base Rate adds interest to the debt. When what the position earns outweighs that interest, the net rate can turn negative, and minting can end up paying the minter.

So managing this strategy means following everything that flows through the position, and comparing the loan rate with what you could earn elsewhere is only part of the picture.

#### Opening a USDp position

Alice holds 10 pETH, worth $3,000 each. She deposits them into the USDp market and opens a position with 10,000 USDp of debt. In this example USDp is valued at its $1 target, and fees and other adjustments are left out of the opening.

| Position | Value |
| --- | --- |
| Collateral | 10 pETH |
| Collateral value | $30,000 |
| Debt | 10,000 USDp |
| Collateral ratio | 300% |

Alice can hold, spend or deploy the 10,000 USDp anywhere, and her pETH stays in the position, so she keeps its exposure. Using the USDp doesn’t reduce her debt, so she keeps managing the position and needs USDp available when she wants to repay.

#### Receiving pETH yield for minting

Polaris rewards minters with a share of the pETH yield the protocol generates. It comes from bonding curve swaps, Floor Loans and pETH to POLAR conversions. The Fee Router burns the pETH fees at the floor, which raises it, and uses the released ETH, together with the ETH fees from Floor Loans, to buy pETH on the curve, which raises the market price, and then sends that pETH out through [pETH flows](https://docs.polaris.finance/architecture/flows). In each market, minters share it in proportion to their eligible debt, not to the collateral they deposit.

| Step | Illustrative value |
| --- | --- |
| Alice’s share of eligible USDp debt | 1% |
| pETH sent to USDp minters in the period | 10 pETH |
| Alice receives | 0.1 pETH |
| Value at $3,000 per pETH | $300 |

These rewards come on top of any appreciation of the pETH she already holds as collateral. Minting more would raise her share, together with her interest cost and her risk.

#### Health Rate

Alice can also receive Health Rate payments if her leverage is lower than the rest of the market. Higher-leverage positions fund these payments. Her 300% ratio alone doesn’t decide whether she receives or pays, because what matters is how her position compares with the wider market.

#### How arbitrage changes the position

When USDp trades above $1, an arbitrageur can send ETH through the bonding curve, receive pETH and use it to buy newly issued USDp at $1, then sell it above $1. The incoming ETH also pushes the pETH price up the [bonding curve](https://docs.polaris.finance/architecture/bonding-curve), which raises the value of the pETH Alice already holds.

The collateral and debt behind that new USDp are spread across all existing positions, together with the peg-buy fee. So Alice’s position grows with the market. The fees follow [spike-and-decay pricing](https://docs.polaris.finance/design/spike-and-decay-fees), rising with activity and falling when things calm down, so a busy peg means more fee income. The overall result depends on both the fees earned and the change in collateral and debt.

If USDp then trades below $1, an arbitrageur can buy it on the market and redeem it for pETH. Redemptions remove collateral and debt across the affected positions, and the redemption fees go to all positions. Alice may end up with a smaller position and more fee income.

| When | Collateral | Debt | Fees |
| --- | --- | --- | --- |
| USDp above $1, peg buys | Grows | Grows | Alice receives a share |
| USDp below $1, redemptions | Shrinks | Shrinks | Alice receives a share |

Through [Adaptive Peg Defense](https://docs.polaris.finance/design/adaptive-peg-defence), the position takes part in both the expansion and the contraction of USDp supply and earns fees in both directions. Managing it means following these flows together with its collateral value and debt.

#### Comparing yield and interest

Here is what Alice might see over a holding period, with pETH at $3,000 and USDp at $1. To keep yield and interest clear, the example assumes that peg buys and redemptions cancel each other out on her collateral and debt, apart from the fees.

| Flow | Effect | Value |
| --- | --- | --- |
| Minter yield | Alice receives 0.1 pETH | +$300 |
| Health Rate | Alice is on the receiving side | +$60 |
| Peg-buy and redemption fees | Her share of arbitrage activity | +$90 |
| Base Rate | 400 USDp added to her debt | −$400 |
| Net of these flows | Before other costs | +$50 |

In this example the flows Alice receives are larger than the interest she pays, so she is getting paid to mint. This is most likely when Polaris is busy and her leverage is low, because pETH flows, peg fees and the Health Rate all grow in those conditions.

Alice receives $450 of yield and fees against $400 of interest. In practice the result also depends on the pETH price and on how peg activity changes her balances. The two rates have different jobs, since the Base Rate adds to the debt and the Health Rate redistributes value between positions. See [Interest Rates](https://docs.polaris.finance/design/interest-rates).

#### Managing collateral health

Alice follows two things, her collateral ratio and the amount of USDp she needs to repay. Neither depends only on her original deposit. Peg buys add both collateral and debt, so if her debt grows faster than her collateral, the ratio falls even though she earns fees and holds more pETH.

| Moment | Collateral | Debt | Ratio |
| --- | --- | --- | --- |
| At opening | $30,000 | 10,000 USDp | 300% |
| After a period of peg buys | $35,000 | 15,000 USDp | 233% |
| Then ETH falls 20% in dollars | $28,000 | 15,000 USDp | 187% |

Even after a 20% drop in the ETH price, her position stays well above the 115% minimum. But she would now need 15,000 USDp to close, although she only minted 10,000 herself. Redemptions can bring the debt down, but they also remove collateral, and USDp returning to $1 doesn’t restore her original position. To raise her ratio she can add pETH or repay part of the debt, and she keeps earning while she adjusts. The thresholds are in [Liquidations](https://docs.polaris.finance/design/liquidations).

#### Using GOLDp instead

The same approach works with GOLDp, with one more variable. The debt follows the oracle price of gold, so Alice watches the value of pETH against gold, and the pETH price alone is not enough.

|  | Start | pETH +10%, GOLDp +25% |
| --- | --- | --- |
| Collateral | $30,000 | $33,000 |
| Debt value | $10,000 | $12,500 |
| Collateral ratio | 300% | 264% |

The position is less collateralized even though pETH went up, because the gold debt grew faster. Holding the minted GOLDp keeps an asset she can repay with. Selling it creates a different exposure, since she may need to buy GOLDp back at a higher price later.

#### Minting is not the same as going short

A debt in USDp or GOLDp follows the dollar or gold. If Alice keeps the pAsset she minted, her debt and her balance move together and cancel out, so her only exposure is still the pETH in the position. She takes on a short exposure only when she sells the pAsset, for example to buy more ETH with her USDp or to swap her GOLDp into other assets. Minting GOLDp doesn’t make you short gold unless you sell the GOLDp.

Holding the pAsset protects her net exposure, but not the position itself. If the ratio falls below 115%, the position can be liquidated even if she still holds every USDp or GOLDp she minted. In that case the position closes, its collateral is taken to cover the debt and the liquidation penalty, and she keeps the pAsset in her wallet. If the market's reserve backing falls below its Defensive Mode threshold, she can't take on new debt, and any other change goes through only if it doesn't lower the market's backing and the position stays above 115%.

#### Making the most of the minted pAsset

| Option | What it does for Alice |
| --- | --- |
| Deposit it in the Earn Pool | Earns back part of the interest paid by every minter, her own included |
| Stake POLAR as sPOLAR | Returns another part of minter interest to her |
| Short vpETH on a secondary market | Hedges the premium of her collateral, as shown in the vpETH option |
| Mint when the effective cost is negative | The Base Rate falls toward its minimum when the pAsset trades above target, and if the position earns more than it pays, minting ends up paying her |

In the unlikely possibility of a liquidation too big for the Earn Pool to cover, the liquidated position’s collateral and debt are shared across all positions in the market. Alice would receive a slice of pETH and a slice of debt. The pETH is usually worth more, because positions are normally liquidated before their collateral falls below their debt, but a position liquidated too late can pass on more debt than collateral.

#### Closing the position

Alice closes by repaying the current debt in the pAsset and withdrawing her collateral. If the pAsset is deployed elsewhere, she brings it back first. Waiting until the position is close to its liquidation threshold leaves less room for price moves, delays and repayment costs.

### Backing USDp with collateral only

You can support the USDp market by depositing pETH without minting any USDp. This opens a collateral-only position, which earns fees from peg activity and can receive Health Rate payments for adding to the market’s backing. You can think of it as being a decentralized market maker for USDp and GOLDp.

#### Why back USDp

Bob already wants to hold pETH. By depositing it into the USDp market, he keeps his pETH exposure and puts the same collateral to work behind a decentralized stablecoin. Peg-buy and redemption fees give him extra income, and higher-leverage positions pay safety payments to lower-leverage and collateral-only positions like his.

In return, his position takes part in changes to the market’s collateral and debt, so it needs more attention than pETH sitting in a wallet. Collateral-only describes how the position opens, though it can't promise that its debt stays at exactly zero forever.

#### Opening the position

Bob owns 10 pETH worth $3,000 each. He deposits them into the USDp market without minting. He has no USDp to spend, and his capital stays committed as pETH collateral. The examples keep pETH at $3,000 and USDp at $1 to isolate what happens to the position.

| Position | Value |
| --- | --- |
| Collateral | 10 pETH, $30,000 |
| Debt | 0 USDp |
| Net value | $30,000 |

#### Earning fees and safety payments

Arbitrageurs pay a protocol fee when they buy USDp at peg or redeem it for pETH. These fees are shared across existing USDp positions, collateral-only ones included. They follow [spike-and-decay pricing](https://docs.polaris.finance/design/spike-and-decay-fees), so sustained activity brings more fee income as the market expands or contracts.

Bob can also receive Health Rate payments from higher-leverage positions. How much depends on his relative leverage and on the market’s backing, and they can grow when that backing weakens. See [Interest Rates](https://docs.polaris.finance/design/interest-rates).

| Income | Illustrative value |
| --- | --- |
| Peg-buy and redemption fees | +$90 |
| Health Rate payments | +$60 |
| Total over the period | +$150 |

#### How peg activity changes the position

When USDp trades above $1, an arbitrageur can buy newly minted USDp from the protocol and sell it above peg. The pETH collateral and USDp debt behind it are spread across existing positions, together with the fee. So Bob can pick up a small amount of debt without minting USDp himself, and it always arrives together with his share of the fee. When USDp trades below $1, arbitrageurs redeem it for pETH, which removes collateral and reduces debt across positions.

#### When debt turns into a credit

Since the reductions follow protocol accounting, Bob’s debt can go below zero. In that case the protocol owes him USDp instead, and mints it to him when he closes the position. While the market is in Defensive or Recovery Mode, a position with negative debt stays as it is until the market recovers. So redemptions can end up paying him, on top of the fees he already earns.

| Snapshot | Collateral | Debt | Net value |
| --- | --- | --- | --- |
| At opening | 10 pETH | 0 USDp | $30,000 |
| During an expansion | 11 pETH | 3,000 USDp | $30,000 |
| At closing, after redemptions | Remaining pETH | −150 USDp | Bob also receives 150 USDp |

Each row is a separate snapshot, so the numbers don’t follow from one another. A redemption doesn’t simply undo an earlier peg buy, and USDp returning to $1 doesn’t put Bob’s balances back where they started. The −150 USDp in the last row is a credit from redemptions, and it comes on top of the $150 of fee income shown earlier. These adjustments are explained in [Adaptive Peg Defense](https://docs.polaris.finance/design/adaptive-peg-defence).

#### What changes once the position has debt

| If the position has positive debt | Effect |
| --- | --- |
| pETH flows to minters | It receives a share in proportion to its debt |
| Base Rate | Interest is added to the debt |
| Health Rate | Based on its current leverage, not on how it opened |

If peg buys add debt to Bob’s position, that debt follows the same rules as any mint position. Bob then keeps an eye on his collateral ratio, though with so little debt it is very unlikely to get anywhere near the limit. In return, his position now gets what only mint positions receive, a share of pETH flows, and like every minter he now pays the Base Rate on that debt.

#### How safe the position is

Through peg buys, debt only reaches a collateral-only position together with at least as much value in pETH. Redistributions usually work the same way, but a position liquidated too late can pass on more debt than collateral. His ratio starts very high and only drifts down slowly as debt grows, so it stays far above the 115% minimum and liquidation is highly unlikely. A quick look at the ratio from time to time is still a good habit. The weaker the market’s backing gets, the more the Health Rate pays positions like Bob’s, which makes them the ones that earn the most exactly when the market needs support.

#### Closing the position

To close, Bob repays any positive debt and withdraws his collateral. If the balance is negative, the protocol mints the corresponding USDp to him. The underlying mechanics are in [pAsset Minting](https://docs.polaris.finance/architecture/passet-minting).

### Earning positive carry with GOLDp

You can mint GOLDp against pETH and put it to work in the GOLDp Earn Pool, or in a liquidity pool that pairs it with XAUT or PAXG. The strategy has positive carry when what the combined position earns is more than what it costs to borrow and maintain.

#### Why mint GOLDp for carry

Two separate conditions make the carry attractive. When GOLDp trades above its gold target, arbitrageurs buy new supply at peg, and sustained net minting pushes the Base Rate down, which lowers the main cost of borrowing. Redemptions push it the other way. Separately, the market can receive pETH flows, shared among minters by eligible debt.

| Condition | What drives it | Effect on the carry |
| --- | --- | --- |
| A low Base Rate | Demand for GOLDp above its target | Borrowing costs less |
| Meaningful pETH flows to GOLDp | The flows allocated to the market and the debt sharing them | Minting earns more |

If the rewards are worth more than the borrowing cost, minting has a negative effective cost. On top of this, it's important to notice that low borrowing costs and high pETH incentives are separate conditions. And above-peg demand can support the first condition but doesn’t guarantee the second. See [Interest Rates](https://docs.polaris.finance/design/interest-rates) and [Flows](https://docs.polaris.finance/architecture/flows).

When GOLDp keeps trading above its target, the Base Rate falls toward its minimum, and the pETH flows and fees received by the position can make the net cost of minting negative. In that case, minting GOLDp and swapping it into other onchain gold like PAXG or XAUT can potentially become a carry strategy on its own.

#### Opening the position

Alice deposits 10 pETH worth $3,000 each and mints $10,000 of GOLDp at its oracle target, a starting ratio of 300%. She keeps her pETH exposure through the collateral and chooses where the GOLDp goes to be a productive asset.

| Route | What it earns | What to watch |
| --- | --- | --- |
| GOLDp Earn Pool | A share of GOLDp minter interest and pETH from liquidations | Liquidations turn part of the deposit into pETH |
| GOLDp / XAUT or PAXG pool | Swap fees and any incentives | The prices of GOLDp and the other gold token can diverge |

#### Depositing into the GOLDp Earn Pool

The deposit receives a share of minter interest and pETH from liquidations, and Alice’s position keeps receiving its own minter yield. The pool’s return depends on total interest and on the deposits sharing it, and a low borrowing rate also means less interest for the pool. When a liquidation happens, part of the deposited GOLDp cancels debt and the deposit receives pETH, so Alice may need to turn some pETH back into GOLDp to repay. See [Earn Pools](https://docs.polaris.finance/architecture/earn-pools).

#### Providing liquidity with XAUT or PAXG

Alice needs both tokens in the pool’s proportions. She can buy the other gold token with part of her GOLDp or bring separate capital, which then counts in her return. The position earns swap fees and any available incentives. Both tokens track gold, but their market prices can drift apart, so what she withdraws may differ from what she put in.

#### Comparing income and borrowing costs

Alice takes the Earn Pool route. For this example, her share of Earn Pool income exceeds the interest accruing on her own debt, and the amounts below are assumed for an illustrative period and are not expected returns.

| Flow | Illustrative amount |
| --- | --- |
| Minter yield on her position | +0.1 pETH |
| Earn Pool interest received | +0.06 GOLDp |
| Base Rate interest added to her debt | −0.04 GOLDp |
| Net carry from these flows | +0.1 pETH and +0.02 GOLDp |

In this case, her GOLDp income covers the interest and leaves 0.02 GOLDp, plus 0.1 pETH of minter yield, so she doesn’t need to sell pETH to pay interest. The example assumes no liquidations and no net changes from peg activity, and leaves out the Health Rate and peg fees. A real calculation could include every flow over the same period, and a return in pETH and GOLDp still changes in dollars as their prices move.

#### Managing the combined position

| What changes | Effect on the strategy |
| --- | --- |
| The Health Rate | Alice pays or receives it depending on her leverage against the market |
| Peg buys add debt | Her Earn Pool or LP position may no longer cover what she owes |
| Gold rises faster than pETH | Her ratio falls even if both rise in dollars |
| Borrowing costs rise or pETH flows fall | The carry gets thinner |
| LP income weakens or Earn Pool balances shift | Less income against the same debt |

So Alice watches both the carry and her collateral health. The position mechanics are on the page about minting and managing a position.

#### Closing the position

Alice withdraws from the Earn Pool or the liquidity pool, collects her rewards and gets enough GOLDp to repay the current debt. Any shortfall has to be covered before her pETH is released. Positive carry describes income against the cost of holding the position, and the total return also includes the price changes of the collateral and the assets she deployed.

### Holding USDp or GOLDp

You don’t need to mint to use USDp and GOLDp. Both can be bought on the market like any other token, and holding them carries no debt and no liquidation risk. Holding GOLDp means being long gold, the same way you would be with PAXG or XAUT, and holding USDp gives you a dollar stablecoin.

#### Putting it to work

Most onchain gold just sits in a wallet waiting for the price to move. Bob buys GOLDp and chooses where to keep it.

| Where Bob keeps it | What it earns | What to watch |
| --- | --- | --- |
| In his wallet | Nothing, it follows gold | Only the gold price |
| GOLDp Earn Pool | A share of minter interest, and pETH from liquidations | Liquidations slowly turn part of it into pETH |
| GOLDp/ETH pool | Trading fees | Part of the position sits in ETH, with potential impermanent loss |

USDp works the same way. Bob can keep it in his wallet, deposit it in the USDp Earn Pool for a share of minter interest and pETH from liquidations, or add it to a USDp liquidity pool for trading fees.

#### What keeps it close to its target

Every USDp and GOLDp in circulation was minted by someone against pETH, so what keeps it near its target is the collateral behind every mint position and the peg defense of its market. When it trades away from its target, arbitrageurs bring it back with peg buys and redemptions, as the Peg arbitrage option shows.

### Depositing in an Earn Pool

If you hold USDp or GOLDp, you can deposit it in that market’s Earn Pool. The pool receives a protocol-defined share of the interest paid by every minter, in the same pAsset, plus the pETH collected from liquidations, which normally comes at a gain.

#### Depositing

Bob deposits 20,000 USDp in the [USDp Earn Pool](https://docs.polaris.finance/architecture/earn-pools). His deposit is an NFT he can transfer or sell without withdrawing, and his rewards need to be claimed. Every period, part of the interest paid by USDp minters is minted as new USDp and shared among depositors.

#### When positions are liquidated

The Earn Pool is the first line of defense of its market. When a position falls below 115%, the pool uses its USDp to cancel the debt and takes the position’s pETH. Liquidations normally happen while a position still holds more collateral than debt, so depositors receive more value than they give up, up to the 5% liquidation penalty. The borrower only loses the collateral that covers the debt plus that penalty, and keeps the USDp they minted. In normal conditions, any collateral above that goes back to them.

| Bob’s 20,000 USDp deposit | Before | After a 20% ETH drop |
| --- | --- | --- |
| USDp in the pool | 20,000 | 16,000 |
| pETH received | None | About $4,200 |
| Liquidation gain | None | About $200 |

His deposit now holds part of its value in pETH, so it has more ETH exposure than before. He can keep that pETH or swap it back. In a very fast crash, or if the pETH he received loses value afterward, a deposit can end up with less than it started with.

#### What changes the yield

| If this happens | Bob’s deposit |
| --- | --- |
| Minting grows | More interest flows into the pool |
| Other depositors leave | His share of interest and of each liquidation grows |
| Prices drop sharply | More liquidations, more pETH at a gain |
| The Base Rate falls | Less minter interest for the pool |

The rate that matters for the pool is the [Base Rate](https://docs.polaris.finance/design/interest-rates#base-rate), the interest minters pay in the pAsset. The net rate minters see in the app also includes [pETH flows](https://docs.polaris.finance/architecture/flows), [peg fees](https://docs.polaris.finance/design/adaptive-peg-defence) and the [Health Rate](https://docs.polaris.finance/design/interest-rates#health-rate), but those go to the minters’ positions, not to the [Earn Pool](https://docs.polaris.finance/architecture/earn-pools).

#### For minters

A minter can deposit the USDp they minted and earn back part of the interest they pay. Liquidations will slowly turn part of that deposit into pETH, so over time they hold less USDp against the same debt.

### Arbitraging peg deviations

Sometimes a pAsset trades a little above or below its target on external markets. Peg buys and redemptions let anyone profit from that gap, and every trade pushes the price back toward the target.

In practice most of these trades are expected to be run by bots. They don’t need a collateralized position in Polaris, but they compare quotes against external markets and jump in whenever the gap is big enough to cover the whole route.

#### Buying above peg

USDp trades at $1.02. An arbitrageur sends ETH through the bonding curve into pETH, uses the pETH to buy newly minted USDp at $1 and sells it on the market. Before fees, $1 of ETH buys 1 USDp through this route.

| Item | Illustrative value |
| --- | --- |
| Starting cost before fees | $10,000 |
| Sale of 10,000 USDp at an average $1.02 | $10,200 |
| Difference before costs | $200 |
| Fees for pETH and USDp, market swap and gas | −$80 |
| Net result | $120 |

As more arbitrageurs do the same, the market premium narrows and the [peg-buy fee rises](https://docs.polaris.finance/design/spike-and-decay-fees), until the trade stops being attractive. In volatile moments USDp can stay slightly above $1 because the remaining premium doesn’t cover the higher fee. When activity slows, the fee decays and the trade can work again. The fee shapes when arbitrageurs act, and it doesn’t cap how far USDp can move from its target.

#### Redeeming below peg

USDp trades at $0.98. An arbitrageur buys 10,000 USDp for $9,800 and redeems it for pETH at its $1 target, minus the redemption fee, then swaps the pETH back to ETH.

| Item | Illustrative value |
| --- | --- |
| Starting cost before fees | $9,800 |
| Redemption value before costs | $10,000 |
| Difference before costs | $200 |
| Redemption fee, pETH to ETH swap, trading costs and gas | −$90 |
| Net result | $110 |

Keeping the pETH instead of swapping it leaves exposure to its price. As more arbitrageurs redeem, the redemption fee rises, and USDp can stay a little below $1 until the fee decays. As with peg buys, the fee does not set a hard limit on the market price deviation. Both directions are described in [Adaptive Peg Defense](https://docs.polaris.finance/design/adaptive-peg-defence).

#### Checking whether a trade is profitable

For either route, the net result is the final proceeds minus the starting capital and any cost not already in the quotes. The arbitrageur needs quotes for the full size and for every step, including the effect of its own trade on prices and fees, since a large trade can use up most of the opportunity. Where the route allows it, all steps can go in one atomic transaction that either completes or reverts.

#### The other side of the trade

| Action | Effect on USDp positions |
| --- | --- |
| Peg buy | Adds collateral and debt across positions, and pays them peg fees |
| Redemption | Removes collateral and reduces debt across positions, and pays them peg fees |

Only the protocol’s peg fee goes to positions, collateral-only ones included. How this feels from the side of a position is covered on the pages about minting and managing a position and about backing USDp with collateral only.

#### Applying the strategy to GOLDp

The same comparison works for GOLDp, using its oracle-defined gold target. The bot also has to account for changes in that reference price, on top of the market price, the protocol fee, price impact and gas.

### Staking POLAR

POLAR becomes productive when you stake it as sPOLAR. sPOLAR receives a share of the interest paid by USDp and GOLDp minters, paid directly in USDp and GOLDp, and gives you a voice in the parts of Polaris that are stewarded.

#### Staking

Alice buys POLAR on the market and stakes it for a period she chooses, between 1 week and 4 years. She receives an sPOLAR position as an NFT. The POLAR stays staked until the end of its term, but she can transfer or sell the position at any time. Whoever receives it also receives its stewardship weight. That weight, and the share of revenue that comes with it, follows the time left on the stake, so it shrinks as the end date gets closer, unless the stake is made permanent.

#### What it earns

Every Polaris market sends at least 20% of its interest to sPOLAR, and at least 25% to its Earn Pool. These minimums are immutable, and stewardship sets how the rest is split. None of this depends on new POLAR being emitted, because it comes from minting activity, and the treasury earns in exactly the same way by staking its own POLAR.

#### A way for minters to lower their cost

Alice also has a USDp mint position. Part of the interest she pays as a minter comes back to her through sPOLAR, which lowers her effective cost of minting.

#### Stewardship

| sPOLAR can adjust | sPOLAR can never change |
| --- | --- |
| Flow weights and incentives toward markets | The bonding curve |
| Interest rate splits | The liquidation rules |
| POLAR conversion parameters | The collateral behind pAssets |
| Replacement of faulty oracle feeds | The immutable core contracts |

---

## How the peg holds

URL: https://docs.polaris.finance/academy/#usdp-off-peg

When USDp trades away from $1, Polaris doesn't wait for minters to react: arbitrageurs can buy or redeem at peg directly against the protocol. The market changes its own size until the price comes back, and every position in it takes part. Following a single peg trade from start to finish is a good way to see how many parts of the system move together.

The example uses USDp, but GOLDp works exactly the same way, with the price of gold as its target instead of $1.

### Above $1, the market grows

Say USDp trades at $1.004 because demand for it is rising. An arbitrageur deposits ETH into the bonding curve, receives pETH and uses it to buy newly minted USDp at $1. Then they sell it on the market at $1.004 and keep the difference. The extra supply pushes the price back toward $1. Each peg buy and redemption pays a fee that rises after a burst of activity and falls back as things calm down, so after heavy activity the price can stay a little away from $1 until the fee comes down.

What makes this interesting is where that new USDp comes from, as nobody had to open a position to create new supply. The protocol adds the pETH paid by the arbitrageur and the matching debt to every open position in the market, in proportion, so the whole market grows by a little. Each position also earns a share of the fee the arbitrageur paid for the trade.

For our position, peg buys worth 1% of the market look like this.

|  | Before | After 1% in peg buys |
| --- | --- | --- |
| pETH collateral | $16,000 | $16,100 |
| USDp debt | 10,000 | 10,100 |
| Collateral ratio | 160% | 159.4% |
| Fees | none | Its share of the peg fee |

The ratio moves by a little over half a point, and the position gets paid for providing the supply.

### The effects reach beyond the market

The trade doesn't stop at the USDp market. The arbitrageur started by depositing ETH into the bonding curve, which pushed the pETH spot price up and made the premium a bit bigger. That deposit also paid a swap fee, which went through the [Fee Router](https://docs.polaris.finance/design/fee-router), raised the floor for every pETH holder and bought pETH back on the curve, in every market.

Meanwhile, the [Base Rate](https://docs.polaris.finance/design/interest-rates#base-rate) notices that more USDp is being minted than redeemed and starts falling toward its minimum. Minting becomes cheaper, so supply can keep growing as long as demand is there. The Earn Pool and sPOLAR now earn interest on more USDp, each unit at a slightly lower rate.

### Below $1, the market shrinks

The opposite happens when USDp trades below $1. An arbitrageur buys cheap USDp on the market and redeems it at $1 for pETH. The protocol removes collateral and debt from every open position in the same proportion, and again each one earns a share of the fee.

This time ratios go up. The same position, after redemptions worth 1% of the market, holds $15,900 of pETH against 9,900 USDp of debt, which is 160.6%. The Base Rate rises as redemptions outpace minting, making new USDp more expensive until the price recovers, and the Earn Pool and sPOLAR earn a higher rate on a smaller supply. If the arbitrageur then swaps the pETH they received back to ETH, the pETH spot price slides a little down the curve.

|  | USDp above $1 | USDp below $1 |
| --- | --- | --- |
| Mint positions | Grow a little, ratio slightly lower, earn fees | Shrink a little, ratio slightly higher, earn fees |
| Collateral-only positions | Pick up a small amount of debt, earn fees | Debt can go below zero, earn fees |
| Base Rate | Falls, minting gets cheaper | Rises, minting gets more expensive |
| Earn Pool and sPOLAR | More USDp paying a lower rate | Less USDp paying a higher rate |
| pETH | ETH enters the curve, spot and floor go up | pETH may be swapped back, spot can go down |

### Why every position is involved

The positions in a market hold the pETH that backs every USDp, so they are the natural counterpart for the peg. You can think of the whole market as a market maker's book, where open positions provide the inventory and arbitrageurs pay a fee every time they trade against it.

Because each trade is split across all the positions in the market, every single one sees only a small change, and it is paid for it. The pETH a position receives is worth at least as much as the debt it takes on, so its value doesn’t go down, and the fee makes it grow a little. What can change is the ratio between collateral and debt. A peg buy pulls it slightly toward 100%, and a collateral-only position goes from an infinite ratio, since it has no debt, to a finite one. The positions that notice it most are the ones already sitting close to 115%, which is one more reason to keep some room above the minimum. And if a market's reserve backing falls below its Defensive Mode threshold, new debt is blocked and [buying at peg](https://docs.polaris.finance/design/adaptive-peg-defence) only goes through if it leaves the market out of Defensive Mode, so peg activity can't add risk to a market that is already under pressure.

---

## How Polaris absorbs an ETH drop

URL: https://docs.polaris.finance/academy/#eth-drops

To keep the numbers simple, pETH is assumed to move with ETH in dollar terms. All figures are illustrative.

### The first move hits collateral

Every pAsset is backed by pETH, so when ETH falls 20% in dollar terms, every mint position loses 20% of its collateral value at the same moment. A position with $16,000 of pETH and 10,000 USDp of debt goes from 160% to 128%. It has less room than before, but it is still far from the 115% minimum.

In practice pETH can move a bit more or a bit less than ETH, depending on how users react to the drop. Some sell pETH for ETH, which takes ETH out of the bonding curve and pushes the pETH price down the curve on top of the ETH move. Others buy pETH, for example minters adding collateral to protect their positions, which brings ETH into the curve and softens the move. Which side wins depends on the size of the drop and on how users respond. When ETH does leave, how much the price moves depends on the share of the reserve that leaves, not on the amount of ETH. Before fees and with the floor at 80% of the price, if 10% of the reserve leaves, pETH falls by about 1% against ETH, and if 30% leaves, by about 4%, whatever the size of the reserve. The closer the floor is to the price, the smaller the move. A larger reserve only means that more ETH has to leave to cause the same move. The extra move also has a limit, since pETH can never trade below its floor in ETH.

Positions that started with less room are a different story. Any position that was below about 144% before the drop now sits under 115%, and anyone can liquidate it onchain.

Two groups are untouched by this first move. Loans against fpETH are counted in ETH on both sides, so a fall in the dollar price of ETH makes no difference to them and they can't be liquidated. Collateral-only positions with no debt also have nothing to liquidate, even if their pETH is now worth less in dollars.

### The Earn Pool steps in

When a position is liquidated, the market's Earn Pool uses its USDp to cancel the debt and takes the position's pETH. Liquidations normally happen while a position still holds more collateral than debt, so depositors receive more value in pETH than they gave up in USDp, up to the 5% liquidation penalty, which makes a sharp drop the moment when the Earn Pool earns the most. The borrower only loses the collateral that covers the debt plus that penalty, and keeps the USDp they minted. In normal conditions, any collateral above that goes back to them.

| A 20,000 USDp deposit | Before the drop | After the liquidations |
| --- | --- | --- |
| USDp in the pool | $20,000 | $16,000 |
| pETH received | none | about $4,200 |
| Total value | $20,000 | about $20,200 |

The deposit is now worth about $200 more than before, and part of that value is held in pETH. This gives it more ETH exposure, so if pETH keeps falling and the depositor holds on to it, the gain can shrink or turn into a loss.

### What happens to that pETH reaches every market

The next step is the one that connects different markets. Depositors who received pETH can keep it, or swap it back to ETH through the bonding curve. If many of them sell at once, the pETH spot price slides down the curve, and that lower price applies to every market at the same time.

USDp and GOLDp keep separate debt and separate Earn Pools, but they share the same collateral. So a wave of liquidations in the GOLDp market, followed by depositors selling their pETH, can lower the collateral value of positions in the USDp market, and the other way around. The effect is shared across every pETH holder, so each one feels a small part of it, but it is the reason a position in one market can be moved by events in another.

vpETH is the part of pETH that absorbs this move, because it carries the premium above the floor. The floor itself doesn't move, so fpETH holders keep the same amount of ETH behind every token.

### The forces that push back

At the same time, several parts of the system start working in the opposite direction, without anyone having to act.

Every swap made during the sell-off pays a fee, and those fees go through the [Fee Router](https://docs.polaris.finance/design/fee-router), which burns pETH at the floor and uses the released ETH to buy pETH back on the curve. So even a rough week keeps the floor rising and brings new buying into the market price. The [Health Rate](https://docs.polaris.finance/design/interest-rates#health-rate) also gets stronger as the market's backing weakens, charging more to high-leverage positions and paying more to conservative and collateral-only ones. That makes it more attractive to add collateral, and less attractive to stay close to the limit.

Interest doesn't stop either. Minters keep paying it through the drop, so the Earn Pool and sPOLAR keep receiving their share. And if the market's reserve backing falls below its Defensive Mode threshold, [Defensive Mode](https://docs.polaris.finance/design/defensive-mode) blocks new debt and the actions that would weaken it further, which How markets protect themselves covers in detail.

| What pushes down | What pushes back |
| --- | --- |
| Collateral loses dollar value | Liquidations clear the weakest positions, and the Earn Pool takes their pETH at a gain |
| Depositors selling pETH lower the spot price | Their swap fees go through the Fee Router, raise the floor and buy pETH back |
| Some positions sit close to the limit | The Health Rate charges them more and pays safer positions more |
| Market backing gets thinner | Defensive Mode pauses actions that would weaken it further |

### If the Earn Pool runs short

In a very large drop, the Earn Pool may not hold enough USDp to repay every failed position. In that case the rest is shared across the other positions in the same market, in proportion to their collateral. Each one receives a slice of pETH and a slice of debt. The pETH is usually worth more, because positions are normally liquidated before their collateral falls below their debt, but a position liquidated too late can pass on more debt than collateral.

The more USDp sits in the Earn Pool, the more liquidations it can absorb before anything reaches other positions, so redistribution stays rare. For the same reason, depositors leaving the pool in the middle of a sharp drop make [redistribution](https://docs.polaris.finance/design/liquidations) more likely for everyone else in the market.

For our 128% position, its share might add $460 of pETH and 400 USDp of debt. Its ratio moves from 128% to 127.5%, and it ends up with a bit more collateral than debt added. A redistribution can only go through if the market's collateral ratio at current prices stays at 140% or above afterwards, in every mode, so it can't push an already weak market further down. If a redistribution would take the market below that level, the liquidation doesn't go ahead and the position stays open until conditions change.

### Who needs to do something

After all of this, most users don't need to do anything. The ones who should look at their positions are those who started with little room, and those who now hold assets they may want to rebalance.

| Position | After a 20% drop |
| --- | --- |
| Mint position that started well above 144% | Nothing urgent |
| Mint position that started close to 144% | Add pETH or repay part of the debt |
| Earn Pool deposit | Decide whether to keep or sell the pETH received |
| vpETH | Decide whether to hold, hedge or merge back into pETH |
| Collateral-only | Check the ratio, since peg buys and redistributions can add debt to the position |
| fpETH floor loan, sPOLAR | Nothing |

---

## How deposits shape pETH

URL: https://docs.polaris.finance/academy/#deposits

The amount of ETH inside Polaris changes all the time, as new users arrive and others leave. Those movements change the value of pETH, but only one part of it, so knowing which part is the key to reading what happens to every position.

### Two kinds of growth

pETH grows in two different ways. The floor rises every time fees are burned at the floor through the [Fee Router](https://docs.polaris.finance/design/fee-router), and once it has risen it stays there, whatever happens to deposits afterward. This is the part fpETH carries.

The premium depends on the bonding curve. When ETH comes in, pETH moves up the curve and the premium gets bigger. When ETH leaves, pETH moves back down and the premium gets smaller. This is the part vpETH carries.

One detail that ties the two together is that deposits and withdrawals both go through the bonding curve and both pay swap fees, so ETH leaving the protocol still adds a little to the floor on its way out.

### Six months, two directions

Let's start with pETH at 1.50 ETH, made of a 1.20 ETH floor and a 0.30 ETH premium, and look at two possible six months. In both, the protocol stays busy, so the floor keeps rising. What changes is the premium.

If deposits keep arriving, more activity lifts the floor to 1.30 ETH and stronger demand lifts the premium to 0.50 ETH, so pETH ends at 1.80 ETH. If deposits leave instead, activity still lifts the floor to 1.28 ETH, but the premium shrinks to 0.27 ETH. pETH ends at 1.55 ETH, still above where it started, because the floor grew more than the premium shrank.

### How it spreads to every position

A change in the pETH price doesn't stay with pETH holders. Every pAsset market uses pETH as collateral, so when deposits arrive and pETH rises, collateral ratios go up across all markets at once and minters have more room to mint. More minting means more interest for the Earn Pools and sPOLAR, and more activity paying fees into the Fee Router.

When deposits leave, the same chain runs the other way. pETH slides down the curve, collateral ratios go down a little in every market, and minters have less room. Floor loans against fpETH feel it in a different way, because fewer pETH in circulation with the same fpETH locked in loans means higher utilization, and higher utilization means a bigger share of the floor growth goes to fees. The Fee Router uses those fees to buy pETH on the curve, which helps offset part of the premium that was lost, and sends that pETH to minters through pETH flows.

| Position | Deposits arrive | Deposits leave |
| --- | --- | --- |
| fpETH | Floor keeps growing | Floor keeps growing |
| vpETH | Premium grows | Premium shrinks |
| pETH | Gains on both parts | Floor growth offsets part of the smaller premium |
| Mint positions | Ratios go up in every market | Ratios go down a little in every market |
| Floor Loans with fpETH | Lower utilization, smaller fee share | Higher utilization, larger fee share |
| Looping with fpETH | The floor is a smaller part of the price | The floor is a larger part of the price, so each round goes further |

### Why the users who stay can earn more

Deposits leaving also change two things that work in favor of the users who stay. The first is the floor ratio, which is the floor of one pETH divided by its price. The floor stays where it is when the spot price comes down the curve, so the floor becomes a larger part of every pETH. Each pETH can then back a larger Floor Loan compared with what it costs, which makes looping with fpETH more efficient and consequently creates a natural demand for pETH.

The second is utilization. With fewer pETH in circulation and the same fpETH locked in Floor Loans, utilization goes up, and so does the share of floor growth paid as fees. Those fees go through the Fee Router and come out as pETH flows, shared among the minters who stayed. So a smaller reserve can pay more to each user who remains, reigniting the flywheel.

### Every action feeds the next one

Up to here we looked at deposits as something that happens to the protocol from the outside. But most of what moves pETH comes from people using Polaris, and every action they take sets off the next one. Let's follow one of these chains, starting from the floor.

When the floor grows, every fpETH is worth more ETH, so fpETH holders can borrow more through [Floor Loans](https://docs.polaris.finance/architecture/reserve-loans). Part of that floor growth is paid as fees in ETH, which the Fee Router uses to buy pETH on the curve and send to minters through pETH flows. The borrowed ETH often goes straight back into the bonding curve, to loop or to buy pETH for a mint position, which lifts the spot price and pays more swap fees.

A more valuable pETH gives every market more collateral room, so more USDp and GOLDp can be minted. More minting means more interest for the Earn Pools and sPOLAR, and growing demand for pAssets brings more peg buys, which add ETH to the curve and pay fees to every open position. Along the way, every swap and every loan feeds the Fee Router, and the floor rises once more.

| Action | Leads to | Which then |
| --- | --- | --- |
| The floor grows | More ETH can be borrowed against fpETH, and Floor Loans pay more fees | The fees buy pETH on the curve and go to minters through pETH flows |
| Borrowed ETH comes back into the curve | A higher spot price and more swap fees | A larger premium and a higher floor |
| pETH is worth more | Collateral ratios go up in every market | More room to mint pAssets |
| More pAssets are minted | More interest for the Earn Pools and sPOLAR | Higher yield for pAsset holders, which supports demand |
| Demand for pAssets grows | Peg buys bring new ETH into the curve | Positions earn peg fees and the floor rises again |

The same path has its own brakes. If borrowing grows too fast, utilization rises and Floor Loans become more expensive, which slows looping down. If minting outpaces demand, USDp drifts below $1 and the [Base Rate](https://docs.polaris.finance/design/interest-rates#base-rate) goes up until supply matches demand again. And when activity slows, the chain turns more slowly, but the floor keeps everything it has gained, because it can never go down.

### Reading a pETH gain

Early growth along the curve is good news for anyone already holding pETH, and it is also the part that can reverse if deposits leave. The floor is the part that builds up over time and stays. Looking at the two separately tells you how much of a pETH gain comes from people using Polaris, and how much comes from new ETH entering it.

---

## How markets protect themselves

URL: https://docs.polaris.finance/academy/#market-stress

Polaris is built to run indefinitely, so every pAsset market has rules for every situation it could end up in, including the rare one where its collateral no longer covers its debt. Nobody needs to pause the market or decide what to do, because each stage is already written into the contracts.

### Defenses that stack up

Each market's protections depend on its reserve backing, which compares the share of the bonding curve reserve that belongs to the market's collateral with the market's total debt. It is different from the dollar value of the collateral, so a market can hold more collateral than debt at spot prices and still be less than fully backed by the reserve, which is why the protections below start well before that point.

| Reserve backing | Stage | What changes |
| --- | --- | --- |
| Above the Defensive Mode threshold | Normal | Everything works normally, except actions that would push the market's backing below the Defensive Mode threshold |
| Below the Defensive Mode threshold of 115% | Defensive Mode | New debt is blocked, and other actions go through only if they don't lower the market's backing |
| Below 100% | Recovery Mode | Defensive Mode rules stay, and redemptions are paid in proportion to the backing |

Most of the time a market never gets past the first row. The [Health Rate](https://docs.polaris.finance/design/interest-rates#health-rate) makes leverage more expensive long before the Defensive Mode threshold, and liquidations keep removing the weakest positions, so [Defensive Mode](https://docs.polaris.finance/design/defensive-mode) is meant to be rare and [Recovery Mode](https://docs.polaris.finance/design/recovery-mode) even more so.

### Defensive Mode

The goal here is to stop the market from getting weaker when there is still plenty of room to recover. New debt is blocked for every position, whatever its own ratio. Everything else, from withdrawing collateral to closing a position, goes through as long as it doesn't lower the market's reserve backing and the position stays above the 115% minimum. Adding collateral and repaying debt always qualify, and so does a withdrawal combined with enough repayment.

Buying at peg only goes through if it leaves the market out of Defensive Mode, and redemptions keep working at full value. Positions with negative debt can normally mint their gains as pAssets, up to that amount. Until the market recovers they stay as they are, because minting would create new pAssets. Earn Pools, Floor Loans, pETH to POLAR conversions and swaps on the bonding curve keep working normally.

### Recovery Mode

To get here, a collateral crash would need to be fast and deep enough to overrun Defensive Mode, the Health Rate and liquidations at the same time. If it ever happens, the market keeps all the restrictions of Defensive Mode and adds one rule designed to keep redemptions fair.

Below full backing, paying every redemption at face value would let the first people out take more than those who come later. So each redemption receives its payout, after the redemption fee, in proportion to the backing left. With 80% backing, a redemption receives 80% of its payout after fees. Each of these redemptions raises the backing a little, so later redeemers face a smaller cut, although the redemption fee rises after each one, so within a short window an earlier redeemer can still receive slightly more.

Below 115% reserve backing, a liquidation goes ahead only if it doesn't lower the backing. In every mode, a redistribution, which happens only if the Earn Pool can't cover a liquidation, has to leave the market's collateral ratio at current prices at 140% or above, so it can't weaken the market further. Below the Defensive Mode threshold, the collateral left after the liquidation penalty stays in the market instead of going back to the borrower.

### The way back

A market leaves Recovery Mode when its backing goes back above 100%, and returns to normal operation once it's back above its Defensive Mode threshold. Usually the biggest push comes from the collateral price recovering, since that is what caused the stress in the first place. Next to that, minters can always add collateral or repay debt, and the protocol's yield keeps flowing into positions. Liquidations keep retiring debt against the Earn Pool, and the Health Rate keeps rewarding the safest positions until the market is healthy again.

### Stress is limited to each market

Each market has its own thresholds, so a GOLDp market in Defensive Mode doesn't put the USDp market in the same state. The link between markets is the shared pETH price, which is explained in How Polaris absorbs an ETH drop. A price move is felt everywhere, but the rules triggered by stress only apply where the stress is.

Some parts of Polaris are outside these stages altogether. For instance, the bonding curve keeps working normally, so anyone can still swap between ETH and pETH, and loans against fpETH are not affected by the state of any pAsset market.

| Position | Normal | Defensive Mode | Recovery Mode |
| --- | --- | --- | --- |
| Mint position | Everything | Add collateral or repay. Withdraw or close only if it doesn't lower the market's backing | Add collateral or repay. Withdraw or close only if it doesn't lower the market's backing |
| Collateral-only | Everything | Can't be changed or closed while it holds gains not yet minted. It keeps those gains and keeps earning from the Health Rate. New collateral can go into a second position | Can't be changed or closed while it holds gains not yet minted. It keeps those gains and keeps earning from the Health Rate. New collateral can go into a second position |
| USDp holder | Hold or redeem at $1 | Hold or redeem at $1 | Redeem for a share of $1 set by the backing, or hold until it recovers |
| pETH and fpETH Floor Loans | Unaffected | Unaffected | Unaffected |

---

## How it all connects

URL: https://docs.polaris.finance/academy/#how-it-connects

Every page so far has followed one event through the system. This last one steps back and looks at the patterns they all share, because once you see them, you can work out on your own how almost anything in Polaris will play out.

### One collateral for many markets

Everything in Polaris is built on pETH. That is what gives every new market deep liquidity and access to the same yield engine from day one, without needing a separate collateral system. It also means that every market shares one price. A move in pETH, whatever caused it, is felt by every position in every market at the same time.

At the same time, each market keeps its own debt, its own Earn Pool and its own stress thresholds, so a price move travels across markets, but a liquidation, a [redistribution](https://docs.polaris.finance/design/liquidations) or a switch to [Defensive Mode](https://docs.polaris.finance/design/defensive-mode) stays inside the market where it happened.

| Shared by every market | Separate for each market |
| --- | --- |
| pETH as collateral and its price | Debt and collateral ratios |
| The bonding curve and its liquidity | The Earn Pool and its liquidation gains |
| The Fee Router and pETH flows | Interest, peg activity and their fees |
| Floor growth | Defensive and Recovery Mode |

### One base for every market

Every pAsset market runs on the same mechanism, so every pAsset can be bought and redeemed at peg against pETH, including the ones that don't exist yet. That turns pETH into a common base for all of them, and it opens the door to an onchain forex market, where any pAsset can be exchanged for any other at oracle prices.

Moving from USDp to GOLDp, or to any pAsset launched later, means redeeming one for pETH and buying the other at peg. Open positions sit on the other side of both trades and ETH is always one step away through the bonding curve, so every pair draws on the same shared liquidity. Most onchain markets split their liquidity across separate pools, one for each pair, and each pool has to be filled on its own before it can handle size. Here every new pAsset is connected to all the others from the day it launches, and every market that grows adds depth to the collateral they all use.

All of it settles onchain against ETH, without a bank or a centralized counterparty in between. Each exchange pays the peg fee on both sides and depends on the state of both markets, since buying at peg only goes through if it leaves that market out of Defensive Mode, and redeeming below full reserve backing pays out in proportion to it.

### Every flow ends with a user

Polaris works as a closed economy. Fees are paid by users and end up with users, after passing through pETH or a market's flows. Interest paid by minters becomes yield for depositors and stakers. The [Health Rate](https://docs.polaris.finance/design/interest-rates#health-rate) moves value from riskier positions to safer ones inside the same market. Nothing goes to a company in the middle, and the treasury only earns through sPOLAR like any other holder.

### Forces that balance each other

The most important pattern across all the scenarios is that almost every change in Polaris triggers a response in the opposite direction. None of these responses needs a vote or a manual decision, as they are built into the protocol and start on their own.

| When this happens | The protocol responds | So that |
| --- | --- | --- |
| USDp trades above $1 | Peg buys add supply and the Base Rate falls | Minting gets cheaper until the price returns to $1 |
| USDp trades below $1 | Redemptions remove supply and the Base Rate rises | Minting gets more expensive until the price recovers |
| Market backing weakens | The Health Rate charges high leverage more and pays safer positions more | The market moves back toward safer ratios |
| Positions fall below 115% | The Earn Pool liquidates them and takes their pETH at a gain | Risky debt is cleared and depositors are paid for it |
| Users sell pETH in a downturn | Their swap fees are burned at the floor and buy pETH back | The floor keeps rising and the price gets fresh demand, even in bad weeks |
| More ETH is borrowed against fpETH | A larger share of floor growth goes to fees | Borrowing costs more, and the fees buy pETH back on the curve |
| Reserve backing falls below the Defensive Mode threshold | Defensive Mode blocks new debt and any action that would weaken the market | The market stops losing ground and has time to recover |

### Effects that spread, and what keeps them small

Some effects do travel from one user to another, and it's better to know them in advance. A peg buy adds a little debt to every position, and a liquidation the Earn Pool can't cover is shared across the market. On top of that, a wave of pETH selling lowers collateral value everywhere.

What these effects have in common is how they are spread in proportion across many positions, so each one sees only a small change, and they usually come with something in return, like a fee or, in most cases, more collateral than debt. They also have clear limits. [Buying at peg](https://docs.polaris.finance/design/adaptive-peg-defence) only goes through if it leaves the market out of Defensive Mode, and a redistribution only goes through if the market's collateral ratio at current prices stays at 140% or above afterwards.

| Effect | Who it reaches | What comes with it | Where it stops |
| --- | --- | --- | --- |
| Peg buys | Every position in the market | A share of the peg fee | Only if the market stays out of Defensive Mode |
| Redistribution | Every position in the market | Usually more collateral than debt | Only if the Earn Pool runs short, and only if the collateral ratio at current prices stays at 140% or above |
| pETH price moves | Every pETH holder, in every market | Swap fees that raise the floor | The floor, which can only go up |
