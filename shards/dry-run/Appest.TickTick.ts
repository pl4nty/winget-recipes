export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://pull.ticktick.com/windows/release_note.json',
		path: 'version',
	},
	urls: [
		'https://download.ticktick.app/download/win/tick_win_setup_release_x86_{version|.|}.exe',
		'https://download.ticktick.app/download/win64/tick_win_setup_release_x64_{version|.|}.exe',
	],
});
