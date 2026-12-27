export default defineShard({
	strategy: async () => {
		const page = await fetch('https://www.bleachbit.org/download/windows').then((r) => r.text());
		const release = /BleachBit-(\d+(?:\.\d+)+)-setup\.exe/i.exec(page)?.[1];
		if (!release) throw new Error('No BleachBit Windows installer on the download page');
		const url = `https://download.bleachbit.org/BleachBit-${release}-setup.exe`;

		// The package version adds the build number, which is only in the installer's version resource
		// (e.g. ProductVersion 6.0.6.633.0 -> 6.0.6.633). It sits near the start of the NSIS stub.
		const response = await fetch(url, { headers: { Range: 'bytes=0-2097151' } });
		if (!response.ok) throw new Error(`GET ${url} returned ${response.status}`);
		const bytes = new Uint8Array(await response.arrayBuffer());
		// UTF-16 strings in the resource may start at either byte parity, so decode both alignments
		const product = [0, 1]
			.map((offset) => new TextDecoder('utf-16le').decode(bytes.subarray(offset)))
			.map((text) => /ProductVersion\0+(\d+(?:\.\d+)+)/.exec(text)?.[1])
			.find(Boolean);
		if (!product?.startsWith(`${release}.`))
			throw new Error(`Unexpected ProductVersion ${product} for ${release}`);

		return { version: product.split('.').slice(0, 4).join('.'), data: { url } };
	},
	urls: ({ data: { url } }) => [url],
});
