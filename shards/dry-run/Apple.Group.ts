const CATALOG = 'https://swscan.apple.com/content/catalogs/others/index-windows-1.sucatalog';

// Each product dict in the Windows Software Update catalog starts with its ServerMetadataURL.
// Pick the newest product of the given feed that ships the MSI, then read the MSI's version from its English distribution.
async function find(catalog: string, feed: string, msi: string, pkgId: string) {
	const product = catalog
		.split('<key>ServerMetadataURL</key>')
		.slice(1)
		.filter((chunk) => chunk.includes(`/${feed}</string>`) && chunk.includes(`/${msi}</string>`))
		.at(-1);
	if (!product) throw new Error(`No ${feed} product with ${msi}`);
	const url = new RegExp(
		`<string>https?://(swcdn\\.apple\\.com/[^<]+/${msi.replace('.', '\\.')})</string>`,
		'i',
	).exec(product)?.[1];
	const dist = /<key>English<\/key>\s*<string>(https?:\/\/[^<]+)<\/string>/i.exec(product)?.[1];
	if (!url || !dist) throw new Error(`Incomplete ${feed} product for ${msi}`);
	const xml = await fetch(dist.replace(/^http:/, 'https:')).then((response) => response.text());
	const version = new RegExp(`<pkg-ref id="${pkgId}" version="(\\d+(?:\\.\\d+)+)"`, 'i').exec(
		xml,
	)?.[1];
	if (!version) throw new Error(`No ${pkgId} version in ${dist}`);
	return { version, url: `https://${url}` };
}

const readCatalog = () => fetch(CATALOG).then((response) => response.text());

function single(feed: string, pkgId: string) {
	return defineShard({
		strategy: async () => {
			const { version, url } = await find(await readCatalog(), feed, `${pkgId}.msi`, pkgId);
			return { version, data: { url } };
		},
		urls: ({ data: { url } }) => [url],
	});
}

// The iTunes feeds have one MSI for each architecture.
function pair(pkgId: string) {
	return defineShard({
		strategy: async () => {
			const catalog = await readCatalog();
			const x86 = await find(catalog, 'WINDOWS_iTunes.smd', `${pkgId}.msi`, pkgId);
			const x64 = await find(catalog, 'WINDOWS64_iTunes.smd', `${pkgId}64.msi`, `${pkgId}64`);
			if (x86.version !== x64.version)
				throw new Error(`Inconsistent versions: x86 ${x86.version}, x64 ${x64.version}`);

			return { version: x64.version, data: { x86, x64 } };
		},
		urls: ({ data: { x86, x64 } }) => [x86.url, x64.url],
	});
}

export default {
	'Apple.AppleApplicationSupport.x64': single('WINDOWS64_iCloud.smd', 'AppleApplicationSupport64'),
	'Apple.AppleApplicationSupport.x86': single('WINDOWS_iCloud.smd', 'AppleApplicationSupport'),
	'Apple.AppleMobileDeviceSupport': pair('AppleMobileDeviceSupport'),
	'Apple.AppleSoftwareUpdate': single('WINDOWS64_iTunes.smd', 'AppleSoftwareUpdate'),
	'Apple.Bonjour': pair('Bonjour'),
};
