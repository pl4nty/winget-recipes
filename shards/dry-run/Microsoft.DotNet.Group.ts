type Product = 'aspnetcore-runtime' | 'runtime' | 'sdk' | 'windowsdesktop';
type Release = { 'release-version': string } & Partial<
	Record<Product, { version: string; files: Array<{ name: string; url: string }> } | null>
>;

const metadata = 'https://builds.dotnet.microsoft.com/dotnet/release-metadata';

// Without a channel, the newest preview or release candidate of the newest channel is used.
const dotnet = (product: Product, file: RegExp, channel?: string) =>
	defineShard({
		strategy: async () => {
			const index = await Anthelion.ky(`${metadata}/releases-index.json`).json<{
				'releases-index': Array<{ 'channel-version': string }>;
			}>();
			const { releases } = await Anthelion.ky(
				`${metadata}/${channel ?? index['releases-index'][0]!['channel-version']}/releases.json`,
			).json<{ releases: Release[] }>();
			const release = releases.find(
				(entry) => entry[product] && entry['release-version'].includes('-') === !channel,
			)?.[product];
			if (!release) throw new Error(`No ${channel ?? 'preview'} release of ${product}`);
			const links = release.files.filter(({ name }) => file.test(name)).map(({ url }) => url);

			return { version: release.version, data: { links } };
		},
		urls: ({ data: { links } }) => links,
	});

export default {
	'Microsoft.DotNet.AspNetCore.8': dotnet(
		'aspnetcore-runtime',
		/^aspnetcore-runtime-win-(?:arm64|x64|x86)\.exe$/,
		'8.0',
	),
	'Microsoft.DotNet.AspNetCore.9': dotnet(
		'aspnetcore-runtime',
		/^aspnetcore-runtime-win-(?:arm64|x64|x86)\.exe$/,
		'9.0',
	),
	'Microsoft.DotNet.AspNetCore.10': dotnet(
		'aspnetcore-runtime',
		/^aspnetcore-runtime-win-(?:arm64|x64|x86)\.exe$/,
		'10.0',
	),
	'Microsoft.DotNet.AspNetCore.11': dotnet(
		'aspnetcore-runtime',
		/^aspnetcore-runtime-win-(?:arm64|x64|x86)\.exe$/,
		'11.0',
	),
	'Microsoft.DotNet.AspNetCore.Preview': dotnet(
		'aspnetcore-runtime',
		/^aspnetcore-runtime-win-(?:arm64|x64|x86)\.exe$/,
	),
	'Microsoft.DotNet.DesktopRuntime.8': dotnet(
		'windowsdesktop',
		/^windowsdesktop-runtime-win-(?:arm64|x64|x86)\.exe$/,
		'8.0',
	),
	'Microsoft.DotNet.DesktopRuntime.9': dotnet(
		'windowsdesktop',
		/^windowsdesktop-runtime-win-(?:arm64|x64|x86)\.exe$/,
		'9.0',
	),
	'Microsoft.DotNet.DesktopRuntime.10': dotnet(
		'windowsdesktop',
		/^windowsdesktop-runtime-win-(?:arm64|x64|x86)\.exe$/,
		'10.0',
	),
	'Microsoft.DotNet.DesktopRuntime.11': dotnet(
		'windowsdesktop',
		/^windowsdesktop-runtime-win-(?:arm64|x64|x86)\.exe$/,
		'11.0',
	),
	'Microsoft.DotNet.DesktopRuntime.Preview': dotnet(
		'windowsdesktop',
		/^windowsdesktop-runtime-win-(?:arm64|x64|x86)\.exe$/,
	),
	'Microsoft.DotNet.HostingBundle.8': dotnet(
		'aspnetcore-runtime',
		/^dotnet-hosting-win\.exe$/,
		'8.0',
	),
	'Microsoft.DotNet.HostingBundle.9': dotnet(
		'aspnetcore-runtime',
		/^dotnet-hosting-win\.exe$/,
		'9.0',
	),
	'Microsoft.DotNet.HostingBundle.10': dotnet(
		'aspnetcore-runtime',
		/^dotnet-hosting-win\.exe$/,
		'10.0',
	),
	'Microsoft.DotNet.HostingBundle.11': dotnet(
		'aspnetcore-runtime',
		/^dotnet-hosting-win\.exe$/,
		'11.0',
	),
	'Microsoft.DotNet.HostingBundle.Preview': dotnet(
		'aspnetcore-runtime',
		/^dotnet-hosting-win\.exe$/,
	),
	'Microsoft.DotNet.Runtime.8': dotnet(
		'runtime',
		/^dotnet-runtime-win-(?:arm64|x64|x86)\.exe$/,
		'8.0',
	),
	'Microsoft.DotNet.Runtime.9': dotnet(
		'runtime',
		/^dotnet-runtime-win-(?:arm64|x64|x86)\.exe$/,
		'9.0',
	),
	'Microsoft.DotNet.Runtime.10': dotnet(
		'runtime',
		/^dotnet-runtime-win-(?:arm64|x64|x86)\.exe$/,
		'10.0',
	),
	'Microsoft.DotNet.Runtime.11': dotnet(
		'runtime',
		/^dotnet-runtime-win-(?:arm64|x64|x86)\.exe$/,
		'11.0',
	),
	'Microsoft.DotNet.Runtime.Preview': dotnet(
		'runtime',
		/^dotnet-runtime-win-(?:arm64|x64|x86)\.exe$/,
	),
	'Microsoft.DotNet.SDK.8': dotnet('sdk', /^dotnet-sdk-win-(?:arm64|x64|x86)\.exe$/, '8.0'),
	'Microsoft.DotNet.SDK.9': dotnet('sdk', /^dotnet-sdk-win-(?:arm64|x64|x86)\.exe$/, '9.0'),
	'Microsoft.DotNet.SDK.10': dotnet('sdk', /^dotnet-sdk-win-(?:arm64|x64|x86)\.exe$/, '10.0'),
	'Microsoft.DotNet.SDK.11': dotnet('sdk', /^dotnet-sdk-win-(?:arm64|x64|x86)\.exe$/, '11.0'),
	'Microsoft.DotNet.SDK.Preview': dotnet('sdk', /^dotnet-sdk-win-(?:arm64|x64|x86)\.exe$/),
};
