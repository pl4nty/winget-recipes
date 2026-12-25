export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'PolarGoose',
		repo: 'BluetoothDevicePairing',
	},
	urls: [
		'https://github.com/PolarGoose/BluetoothDevicePairing/releases/download/{github.rawTag}/BluetoothDevicePairing.zip',
	],
});
