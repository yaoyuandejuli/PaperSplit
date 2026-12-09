// DOM 元素引用
export const elements = {
    fileInput: document.getElementById('fileInput'),
    uploadBtn: document.getElementById('uploadBtn'),
    changeFileBtn: document.getElementById('changeFileBtn'),
    prevPageBtn: document.getElementById('prevPageBtn'),
    nextPageBtn: document.getElementById('nextPageBtn'),
    pageInfo: document.getElementById('pageInfo'),

    // 编辑工具 · 应用：当前页 / 所有页（并排一行）
    applySplitCurrentBtn: document.getElementById('applySplitCurrentBtn'),
    applyToAllBtn: document.getElementById('applyToAllBtn'),

    // 方向旋转
    rotateLeftBtn: document.getElementById('rotateLeftBtn'),
    rotateRightBtn: document.getElementById('rotateRightBtn'),
    rotateAngle: document.getElementById('rotateAngle'),
    rotateFineSlider: document.getElementById('rotateFineSlider'),
    rotateFineVal: document.getElementById('rotateFineVal'),
    // 微调纠偏滑块两侧的「− / +」按钮（逐 0.5° 步进）
    rotateFineMinusBtn: document.getElementById('rotateFineMinusBtn'),
    rotateFinePlusBtn: document.getElementById('rotateFinePlusBtn'),
    resetRotationBtn: document.getElementById('resetRotationBtn'),
    applyRotateCurrentBtn: document.getElementById('applyRotateCurrentBtn'),
    applyRotateAllBtn: document.getElementById('applyRotateAllBtn'),
    // 裁剪后调整（作用于成品页大小，导出时生效）
    cropZoomSlider: document.getElementById('cropZoomSlider'),
    cropZoomVal: document.getElementById('cropZoomVal'),
    cropZoomApplied: document.getElementById('cropZoomApplied'),
    cropZoomState: document.getElementById('cropZoomState'),
    cropZoomInBtn: document.getElementById('cropZoomInBtn'),
    cropZoomOutBtn: document.getElementById('cropZoomOutBtn'),
    cropZoomResetBtn: document.getElementById('cropZoomResetBtn'),
    applyCropZoomBtn: document.getElementById('applyCropZoomBtn'),
    applyCropZoomAllBtn: document.getElementById('applyCropZoomAllBtn'),

    exportBtn: document.getElementById('exportBtn'),
    exportFitSelect: document.getElementById('exportFitSelect'),
    // 清除本文件已保存的编辑配置
    clearSaveBtn: document.getElementById('clearSaveBtn'),
    addSplitBtn: document.getElementById('addSplitBtn'),
    // 去除分割线（点击即删）
    removeSplitBtn: document.getElementById('removeSplitBtn'),
    // 密封线（独立分区：开关 + 四方向贴边 + 状态 + 应用）
    toggleSealLineBtn: document.getElementById('toggleSealLineBtn'),
    sealStatus: document.getElementById('sealStatus'),
    sealLeftBtn: document.getElementById('sealLeftBtn'),
    sealRightBtn: document.getElementById('sealRightBtn'),
    // 上下（横向密封带）
    sealTopBtn: document.getElementById('sealTopBtn'),
    sealBottomBtn: document.getElementById('sealBottomBtn'),
    // 密封线 · 重置：清除当前页所有密封区域
    resetSealBtn: document.getElementById('resetSealBtn'),
    // 密封线 · 应用：当前页 / 所有页（并排一行）
    applySealCurrentBtn: document.getElementById('applySealCurrentBtn'),
    sealApplyAllBtn: document.getElementById('sealApplyAllBtn'),
    // 重置当前页分割线为默认（一条中线）
    resetDefaultsBtn: document.getElementById('resetDefaultsBtn'),
    // 分栏预设：两栏 / 三栏
    splitHalfBtn: document.getElementById('splitHalfBtn'),
    splitThirdBtn: document.getElementById('splitThirdBtn'),
    splitOneBtn: document.getElementById('splitOneBtn'),
    // 擦除内容（框选 + 涂抹）
    maskToggleBtn: document.getElementById('maskToggleBtn'),
    maskBrushBtn: document.getElementById('maskBrushBtn'),
    maskBrushSlider: document.getElementById('maskBrushSlider'),
    maskBrushVal: document.getElementById('maskBrushVal'),
    maskUndoBtn: document.getElementById('maskUndoBtn'),
    clearMasksBtn: document.getElementById('clearMasksBtn'),
    maskApplyBtn: document.getElementById('maskApplyBtn'),
    maskCount: document.getElementById('maskCount'),
    thumbnailsPanel: document.getElementById('thumbnailsPanel'),
    canvasContainer: document.getElementById('canvasContainer'),
    canvasWrapper: document.getElementById('canvasWrapper'),
    emptyState: document.getElementById('emptyState'),
    dragOverlay: document.getElementById('dragOverlay'),

    // A3 固定取景框（红框比例 = A3 横版 420:297，内部裁切超出部分）
    // 内容层：承载「原图编辑态」与「结果预览态」两层，data-mode 控制互斥显示
    a3Content: document.getElementById('a3Content'),
    a3Frame: document.getElementById('a3Frame'),
    a3Clip: document.getElementById('a3Clip'),
    a3PageTag: document.getElementById('a3PageTag'),
    // 结果预览态：主画布上直接显示处理后的 A4 成品页
    a3Preview: document.getElementById('a3Preview'),
    resultPreview: document.getElementById('resultPreview'),
    previewPageTag: document.getElementById('previewPageTag'),
    // 画布状态标签（左上角，提示当前是原图编辑还是结果预览）
    canvasModeBadge: document.getElementById('canvasModeBadge'),
    canvasModeIcon: document.getElementById('canvasModeIcon'),
    canvasModeText: document.getElementById('canvasModeText'),

    // 文件清单（多选导入后展示文件列表；手机端为顶部横向平铺条）
    fileListBox: document.getElementById('fileListBox'),
    fileList: document.getElementById('fileList'),
    fileListCount: document.getElementById('fileListCount'),
    fileListToggle: document.getElementById('fileListToggle'),
    addFilesBtn: document.getElementById('addFilesBtn'),
    importNewBtn: document.getElementById('importNewBtn'),

    rightPanel: document.querySelector('.right-panel'),

    // 导出前排序面板（页级手动排序）
    openSortBtn: document.getElementById('openSortBtn'),
    sortPanel: document.getElementById('sortPanel'),
    sortPanelMask: document.getElementById('sortPanelMask'),
    sortPanelList: document.getElementById('sortPanelList'),
    sortPanelClose: document.getElementById('sortPanelClose'),
    sortPanelCancel: document.getElementById('sortPanelCancel'),
    sortPanelApply: document.getElementById('sortPanelApply'),
    sortPanelReset: document.getElementById('sortPanelReset'),
    sortPanelResetFiles: document.getElementById('sortPanelResetFiles'),
    sortPanelCount: document.getElementById('sortPanelCount')
};
