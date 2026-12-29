export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://pkgs.tailscale.com/stable/?mode=json&os=windows',
		path: 'ExesVersion',
	},
	urls: [
		'https://pkgs.tailscale.com/stable/tailscale-setup-full-{version}.exe',
		'https://pkgs.tailscale.com/stable/tailscale-setup-{version}-x86.msi',
		'https://pkgs.tailscale.com/stable/tailscale-setup-{version}-amd64.msi',
		'https://pkgs.tailscale.com/stable/tailscale-setup-{version}-arm64.msi',
	],
});
