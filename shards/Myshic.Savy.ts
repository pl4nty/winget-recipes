export default defineShard({
	strategy: 'tauri',
	tauri: {
		url: 'https://lxzsgvrqwpnsuizlvzbc.supabase.co/storage/v1/object/public/desktop-releases/latest.json',
	},
});
