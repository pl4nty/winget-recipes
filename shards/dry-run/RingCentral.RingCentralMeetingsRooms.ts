export default defineShard({
	strategy: 'static',
	version: {
		source: 'file',
	},
	urls: ['https://rooms.ringcentral.com/rooms/Windows/download/RingCentralRooms.exe'],
});
