function broadcastRadio(page: string) {
	return defineShard({
		strategy: 'xml',
		xml: {
			url: `https://portal.broadcastradio.com/updates/apps/${page}?track=full`,
			path: 'rss.0.channel.0.item.0.enclosure.0._attributes.sparkle:version',
		},
		urls: ['rss.0.channel.0.item.0.enclosure.0._attributes.url'],
	});
}

export default {
	'BroadcastRadio.AudioMonitor': broadcastRadio('ed5b09f2-5fda-4818-a076-167a1b569863'),
	'BroadcastRadio.BootStuff': broadcastRadio('01074ce9-6ae4-4b98-948d-568d9e622ff2'),
	'BroadcastRadio.BRLiveStudioClient': broadcastRadio('d6716c02-6225-4ca8-9f73-7db00fefe25c'),
	'BroadcastRadio.HardwareService': broadcastRadio('e5b1a09c-20a3-4bb7-9a3a-f8225da3dad4'),
	'BroadcastRadio.MyriadAutoTrackSE': broadcastRadio('4ef48550-a4f7-4853-b546-12a6107fa914'),
	'BroadcastRadio.MyriadManagementService': broadcastRadio('45786b15-ded8-4657-a7dc-c0bc195aa985'),
	'BroadcastRadio.MyriadPlayout': broadcastRadio('135c63c9-e989-4ac0-9220-2a8eec644a75'),
	'BroadcastRadio.MyriadPlayoutRemote': broadcastRadio('537070c4-04a5-42e1-8d84-50eb90b67973'),
	'BroadcastRadio.MyriadPlayoutSupportApplications': broadcastRadio(
		'e1fbc29a-451e-4c76-b6b8-4fd2c0e92182',
	),
	'BroadcastRadio.MyriadSchedule': broadcastRadio('6c31a0d5-33a2-43e0-ad06-46aec385935a'),
};
