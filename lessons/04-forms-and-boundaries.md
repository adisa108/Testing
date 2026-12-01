# 04. Forms, negative tests, and boundary analysis

Estimated study and lab time: 3–4 hours. Complete the preceding module first.


Happy paths show that a feature can work. Negative and boundary tests show which invalid inputs it rejects. Native HTML constraints and application validation are different layers: an invalid email stops form submission in the browser, while an unknown coupon reaches the quote logic and yields an application message.

Read `tests/forms.spec.ts` and the coupon cases in `tests/checkout.spec.ts`. Browser validity objects have prototype-backed fields and do not serialize like plain JSON. The reference assertion reads the boolean inside the page and polls it. See the worked defect in `portfolio/examples/validity-assertion.md`.

Create a decision table before writing tests:

| Cart | Email | Coupon | Expected result |
|---|---|---|---|
| Empty | Valid | Empty | Cart is empty |
| One item | Invalid | Empty | Browser blocks submit |
| One item | Valid | Unknown | Invalid coupon, cart preserved |
| Two items | Valid | SAVE10 | 10% discount, cart cleared |

**Lab:** Cover blank customer name, invalid email, and recovery from an invalid coupon to a valid coupon. Verify that the failed attempt does not silently clear the cart. Use synthetic addresses at `example.com`.

**Done when:** Each test isolates one reason for rejection, verifies a user-visible outcome, and checks relevant state after rejection.

**Portfolio evidence:** Decision table and three new tests. Explain which validation belongs to browser, application, and server.


Return to [course map](../COURSE.md). Record your work in [progress](../portfolio/PROGRESS.md).
