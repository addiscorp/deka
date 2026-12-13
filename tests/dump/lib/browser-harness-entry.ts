import {
  runDekaJs,
  setCompilerArtifactPath,
  terminateSharedSandbox,
} from '@addiscorp/deka-engine/runtime'

setCompilerArtifactPath('https://dsc-wasm.deka.gg/latest/deka-compiler-artifact.json')

const g = globalThis as typeof globalThis & {
  __dekaRunJs?: typeof runDekaJs
  __dekaTerminate?: typeof terminateSharedSandbox
}

g.__dekaRunJs = runDekaJs
g.__dekaTerminate = terminateSharedSandbox
