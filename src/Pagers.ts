export class SearchPagerAll extends VideoPager {
  cb: Function;

  constructor(
    results: PlatformVideo[],
    hasMore: boolean,
    params: any,
    page: number,
    cb: Function,
  ) {
    super(results, hasMore, { params, page });
    this.cb = cb;
  }

  nextPage() {
    this.context.page += 1;

    const opts = {
      q: this.context.params.query,
      sort: this.context.params.sort,
      page: this.context.page,
      filters: this.context.params.filters,
    };

    return this.cb(opts);
  }
}

export class SearchChannelPager extends ChannelPager {
  cb: any;
  constructor(results, hasNextPage, params, page, cb) {
    super(results, hasNextPage, { params, page });
    this.cb = cb;
  }

  nextPage() {
    const page = (this.context.page += 1);

    const opts = {
      q: this.context.params.query,
      page,
    };
    return this.cb(opts);
  }
}

export class ChannelVideoPager extends VideoPager {
  cb: Function;
  constructor(
    results: PlatformVideo[],
    hasNextPage: boolean,
    params,
    cb: Function,
  ) {
    super(results, hasNextPage, { ...params });
    this.cb = cb;
  }

  nextPage() {
    this.context.page += 1;
    return this.cb(
      this.context.url,
      this.context.page,
      this.context.type,
      this.context.order,
    );
  }
}

export class ChannelPlaylistPager extends PlaylistPager {
  cb: Function;
  constructor(
    results: PlatformPlaylist[],
    hasMore: boolean,
    params: any,
    page: number,
    cb: Function,
  ) {
    super(results, hasMore, { params, page });
    this.cb = cb;
  }

  nextPage() {
    this.context.page += 1;

    return this.cb(this.context.params.url, this.context.page);
  }
}

export class SearchPlaylistPager extends PlaylistPager {
  cb: Function;
  constructor(
    results: PlatformPlaylist[],
    hasMore: boolean,
    params: any,
    page: number,
    cb: Function,
  ) {
    super(results, hasMore, { params, page });
    this.cb = cb;
  }

  nextPage() {
    this.context.page = this.context.page + 1;

    const opts = {
      q: this.context.params.query,
      sort: this.context.params.sort,
      page: this.context.page,
      filters: this.context.params.filters,
    };

    return this.cb(opts);
  }
}

export class PlaylistVideoPager extends VideoPager {
  cb: Function;
  constructor(
    results: PlatformVideo[],
    hasMore: boolean,
    params: any,
    cb: Function,
  ) {
    super(results, hasMore, { ...params });
    this.cb = cb;
  }

  nextPage() {
    const nextPageNumber = this.context.page + 1;

    const pager = this.cb(
      this.context.xid,
      nextPageNumber,
      this.context.usePlatformAuth,
    );

    // Advance only when the page actually returned videos, so a failed or empty
    // fetch cannot make a retry skip ahead and drop videos.
    if (pager?.results?.length) {
      this.context.page = nextPageNumber;
    }

    return pager;
  }
}

export class ChannelSearchPager extends VideoPager {
  cb: Function;
  constructor(
    results: PlatformVideo[],
    hasMore: boolean,
    params: { channelUrl: string; query: string; order: string; page: number },
    cb: Function,
  ) {
    super(results, hasMore, { ...params });
    this.cb = cb;
  }

  nextPage() {
    return this.cb({ ...this.context, page: this.context.page + 1 });
  }
}
