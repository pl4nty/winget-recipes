export default defineShard({
	strategy: async () => {
		const xml = await fetch('https://updates.bravesoftware.com/service/update2', {
			method: 'POST',
			headers: { 'Content-Type': 'application/xml' },
			body: `<?xml version="1.0" encoding="UTF-8"?><request protocol="3.0" updaterversion="1" ismachine="0" sessionid="{${crypto.randomUUID()}}" requestid="{${crypto.randomUUID()}}"><os platform="win" version="10" sp="" arch="x64" /><app appid="{B131C935-9BE6-41DA-9599-1F776BEB8019}" version="" nextversion="" lang="" brand="" client=""><updatecheck /></app></request>`,
		}).then((response) => response.text());

		const codebase = /codebase="(https:\/\/updates-cdn\.bravesoftware\.com\/[^"]+\/)"/i.exec(
			xml,
		)?.[1];
		const version = /<manifest\s+version="(\d+(?:\.\d+)+)"/i.exec(xml)?.[1];
		const name = /<package\s+name="([^"]+\.exe)"/i.exec(xml)?.[1];
		if (!codebase || !version || !name)
			throw new Error('Brave Updater update check returned no installer');

		return { version, data: { codebase, name } };
	},
	urls: ({ data: { codebase, name } }) => [`${codebase}${name}`],
});
