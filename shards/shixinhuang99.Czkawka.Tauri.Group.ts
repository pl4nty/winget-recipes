function tauri(file: string) {
	return defineShard({
		strategy: 'github-release',
		github: {
			owner: 'shixinhuang99',
			repo: 'czkawka-tauri',
		},
		urls: [
			`https://github.com/shixinhuang99/czkawka-tauri/releases/download/{version}/CzkawkaTauri_{version}_x64-setup${file}.exe`,
		],
	});
}

export default {
	'shixinhuang99.Czkawka.Tauri': tauri(''),
	'shixinhuang99.Czkawka.Tauri.FFmpeg': tauri('-ffmpeg'),
};
