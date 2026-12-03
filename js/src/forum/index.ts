import { extend } from 'flarum/common/extend';
import app from 'flarum/forum/app';
import CommentPost from 'flarum/forum/components/CommentPost';
import { Fancybox } from "@fancyapps/ui/dist/fancybox/";

// 定义图片选择器
const IMAGE_SELECTOR = '.Post-body img:not(a img):not(.emoji):not([data-fancybox-ignore])';

/**
 * 为核心图片元素打上 Fancybox 所需的数据属性
 * @param {HTMLElement} element - 当前帖子的 DOM 根节点
 * @param {number|string} postId - 当前帖子的唯一 ID
 */
function markImages(element, postId) {
  // 通过筛选器过滤图片，自己用足够了，如果插件多少是否要考虑更好的方案?
  element.querySelectorAll(IMAGE_SELECTOR).forEach((img) => {
    img.setAttribute('data-fancybox', `data-id-${postId}`);
    // img.setAttribute('data-src', img.src);
    // 设置图片鼠标指针样式
    img.style.cursor = 'pointer';
  });
}

app.initializers.add('fastchen-fancybox', () => {
  // console.log('loaded. version: 2.0.0-12031437');
  Fancybox.bind('[data-fancybox]', {
    groupAttr: 'data-fancybox',
    Carousel: {
      Toolbar: {
        display: {
          left: ['counter'],
          middle: [
            'zoomIn', 'zoomOut', 'toggle1to1',
            'rotateCCW', 'rotateCW', 'flipX', 'flipY', 'reset',
          ],
          right: ['autoplay', 'fullscreen', 'thumbs', 'close'],
        },
      },
    },
    Hash: false,
    Thumbs: false,
    dragToClose: true,
    Image: { zoom: true },
    l10n: {
      NEXT: app.translator.trans('fastchen-fancybox.forum.fancybox.next'),
      PREV: app.translator.trans('fastchen-fancybox.forum.fancybox.prev'),
      ZOOM_IN: app.translator.trans('fastchen-fancybox.forum.fancybox.zoom_in'),
      ZOOM_OUT: app.translator.trans('fastchen-fancybox.forum.fancybox.zoom_out'),
      TOGGLE_FULL: app.translator.trans('fastchen-fancybox.forum.fancybox.toggle_full'),
      ROTATE_CCW: app.translator.trans('fastchen-fancybox.forum.fancybox.rotate_ccw'),
      ROTATE_CW: app.translator.trans('fastchen-fancybox.forum.fancybox.rotate_cw'),
      FLIP_X: app.translator.trans('fastchen-fancybox.forum.fancybox.flip_x'),
      FLIP_Y: app.translator.trans('fastchen-fancybox.forum.fancybox.flip_y'),
      RESET: app.translator.trans('fastchen-fancybox.forum.fancybox.reset'),
      TOGGLE_AUTOPLAY: app.translator.trans('fastchen-fancybox.forum.fancybox.toggle_autoplay'),
      TOGGLE_FULLSCREEN: app.translator.trans('fastchen-fancybox.forum.fancybox.toggle_fullscreen'),
      TOGGLE_THUMBS: app.translator.trans('fastchen-fancybox.forum.fancybox.toggle_thumbs'),
      CLOSE: app.translator.trans('fastchen-fancybox.forum.fancybox.close'),
      IMAGE_ERROR: app.translator.trans('fastchen-fancybox.forum.fancybox.image_error'),
    },
  });

  // 当帖子组件在页面上被首次渲染时触发
  extend(CommentPost.prototype, 'oncreate', function () {
    markImages(this.element, this.attrs.post.id());
  });

  // 当帖子内容发生更新时触发
  extend(CommentPost.prototype, 'onupdate', function () {
    markImages(this.element, this.attrs.post.id());
  });
});