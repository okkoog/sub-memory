# Doctor · Shop Clinic 1.1.21 source

The original code is licensed under the [Mozilla Public License 2.0](LICENSE).
This export corresponds to source revision 87076d4129820821c77517b430870029f84d38ac.
The Workshop DLL SHA-256 is 6e676a872050f682f9ad1a040a7ca47f369d2f61e3f842fc0a1cdbaecc2806f1.
The host Assembly-CSharp.dll SHA-256 is 852e61f38879acc4d642eb8ad348680d494f1e21152fdedc9d66e24e049ad2df.

The Workshop runtime supplies the revised patient body artwork separately. The bundled source and GitHub export contain the substitute body assets.

Build the C# project with the .NET SDK and a retail copy of Probably Stolen.
From this folder, run the following command with the path to your local game.

    dotnet build ProbablyStolenDoctor.csproj -c Release -p:GameDirectory="<game folder>"

The matching source archive from the maintainer includes the PowerShell build helper used for the release DLL.
See [audio credits](assets/AUDIO-CREDITS.md) for the monitor sample.
