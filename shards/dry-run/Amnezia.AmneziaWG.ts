export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'amnezia-vpn',
		repo: 'amneziawg-windows-client',
	},
	urls: [
		'https://github.com/amnezia-vpn/amneziawg-windows-client/releases/download/{version}/amneziawg-amd64-{version}.msi',
		'https://github.com/amnezia-vpn/amneziawg-windows-client/releases/download/{version}/amneziawg-x86-{version}.msi',
		'https://github.com/amnezia-vpn/amneziawg-windows-client/releases/download/{version}/amneziawg-arm64-{version}.msi',
	],
});
