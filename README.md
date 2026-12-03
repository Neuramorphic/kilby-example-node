# kilby-example-node

A small Node.js web service with no dependencies, for trying deploys on [Kilby](https://onkilby.com).

- `GET /` answers with a JSON greeting. Set the `GREETING` environment variable to change it.
- `GET /healthz` answers `ok`.
- It listens on the port in `PORT` (8080 when unset).

Run it locally with `npm start`.

## License

MIT
