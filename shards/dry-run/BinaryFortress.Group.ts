// Binary Fortress's in-app update check returns base64-encoded UTF-16LE strings.
// The download link redirects to the versioned installer on binaryfortressdownloads.com.
function binaryFortress(productId: string, name: string) {
	const decode = (value: string) =>
		new TextDecoder('utf-16le').decode(Uint8Array.from(atob(value), (c) => c.charCodeAt(0)));
	return defineShard({
		strategy: async () => {
			const { update } = await fetch('https://api.binaryfortress.com/UpdateCheck/', {
				method: 'POST',
				headers: { 'BFAPI-TargetProductID': productId, 'Content-Type': 'application/json' },
				body: JSON.stringify({ cpu: 64 }),
			}).then((response) => response.json());
			const version = decode(update.version);

			const response = await fetch(decode(update.urlDownloadInstaller), {
				method: 'HEAD',
				redirect: 'manual',
			});
			const location = response.headers.get('location');
			if (!location) throw new Error(`No redirect for the ${name} installer`);

			return { version, data: { location } };
		},
		urls: ({ data: { location } }) => [location],
	});
}

export default {
	'BinaryFortress.ClipboardFusion': binaryFortress('104', 'ClipboardFusion'),
	'BinaryFortress.DisplayFusion': binaryFortress('101', 'DisplayFusion'),
	'BinaryFortress.FileSeek': binaryFortress('103', 'FileSeek'),
	'BinaryFortress.HashTools': binaryFortress('109', 'HashTools'),
	'BinaryFortress.LogFusion': binaryFortress('117', 'LogFusion'),
	'BinaryFortress.TrayStatus': binaryFortress('114', 'TrayStatus'),
	'BinaryFortress.VoiceBot': binaryFortress('123', 'VoiceBot'),
	'BinaryFortress.WindowInspector': binaryFortress('126', 'WindowInspector'),
};
