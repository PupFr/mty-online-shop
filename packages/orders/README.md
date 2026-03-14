# @mty/orders

Order domain package.

## Scope
- order creation from validated cart
- confirmation code generation
- order state machine transitions
- lookup policy contracts

## Rules
- status changes only through state machine
- order marked paid only after verified payment signal
