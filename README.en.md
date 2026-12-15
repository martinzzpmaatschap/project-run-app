# Project Run

Project Run is an oefenprototype (practice prototype) for a trusted circle. A small group of people who know each other confirm an alert together and see the route to a safe place.

## What it is not

Project Run is not an emergency service. It does not replace the authorities or any official warning. In an emergency, always call 112.

## Run it locally

1. Copy env.example to .env.
2. Fill in the two database values. Without them the app still starts, but shows a clear message.
3. Install the dependencies and start the development server with the usual project commands.

Never put a real key in a file that ends up in the repository.

## Roadmap

- An offline channel for when there is no network: we point to Bitchat for this. We do not build our own mesh.
- Stronger protection when confirming alerts.
- More tests and a simple installation guide.

## License

MIT, see LICENSE. The reasoning is in licentie.md.
