import Mux from '@mux/mux-node'

let _mux: Mux | null = null

export function getMux(): Mux {
  if (!_mux) {
    _mux = new Mux({
      tokenId: process.env.MUX_TOKEN_ID!,
      tokenSecret: process.env.MUX_TOKEN_SECRET!,
    })
  }
  return _mux
}

export function getMuxThumbnailUrl(playbackId: string, time = 0) {
  return `https://image.mux.com/${playbackId}/thumbnail.jpg?time=${time}&width=640`
}

export function getMuxStillUrl(playbackId: string, time = 0) {
  return `https://image.mux.com/${playbackId}/thumbnail.jpg?time=${time}&width=1920&fit_mode=smartcrop`
}

export function getMuxAnimatedUrl(playbackId: string) {
  return `https://image.mux.com/${playbackId}/animated.gif?width=640&fps=15&start=4&end=8`
}
