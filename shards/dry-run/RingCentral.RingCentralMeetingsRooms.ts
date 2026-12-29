export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: [
		'https://downloads.ringcentral.com/RCM/RC/rooms/win/RingCentralRoomsSetup.exe',
		'https://downloads.ringcentral.com/RCM/RC/rooms/win/RingCentralRoomsSetup.msi',
	],
});
