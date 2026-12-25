/**
 * @file
 * @author Jan Nejedly [support@3b-fly.eu]
 * @copyright Jan Nejedly
 *
 * @inpackage progress
 */

/** @ignore */
var bbbfly = bbbfly || {};
/** @ignore */
bbbfly.progressbar = {};
/** @ignore */
bbbfly.progressbutton = {};

/** @ignore */
bbbfly.progressbar._reset = function(){
  this.EndProcess();
};

/** @ignore */
bbbfly.progressbar._setProgress = function(end,start){
  if(!Number.isInteger(start)){start = 0;}
  if(!Number.isInteger(end)){end = 0;}

  this._Progress = {
    start: start,
    end: end
  };

  var indicator = this.Controls.Indicator;
  if(!indicator){return;}

  var holder = this.GetControlsHolder();
  var node = holder.Elm();
  if(!node){return;}

  var dims = indicator.GetFrameDims();

  var minWidth = (dims.L+dims.R);
  var maxWidth = ng_ClientWidth(node);
  var innerWidth = Math.floor(maxWidth-minWidth);

  var width = Math.floor(innerWidth/100*(end-start));
  var left = Math.floor(innerWidth/100*start);

  var bounds = {
    W: (width+minWidth)+'px',
    L: left+'px',
    R: null
  };

  if(indicator.SetBounds(bounds)){
    indicator.Update();
  }
};

/** @ignore */
bbbfly.progressbar._doProcess = function(step){
  if(!this.Enabled){return;}

  var pos = (step%16);
  if(pos > 8){pos = (16-pos);}

  pos = Math.floor(pos*10);
  this.SetProgress(pos+20,pos);
};

/** @ignore */
bbbfly.progressbar._startProcess = function(){
  var indicator = this.Controls.Indicator;
  if(!indicator || this._ProcessTimer){return;}

  var node = indicator.Elm();
  if(node){
    node.style.transitionProperty = 'left, right';
    node.style.transitionDuration = '99ms';
  }

  var step = 0;
  var self = this;

  this._ProcessTimer = function(){
    self.DoProcess(step++);
    setTimeout(self._ProcessTimer,100);
  };

  this.SetProgress(0,0);
  this._ProcessTimer();
};

/** @ignore */
bbbfly.progressbar._endProcess = function(){
  var indicator = this.Controls.Indicator;
  if(!indicator || !this._ProcessTimer){return;}

  var node = indicator.Elm();
  if(node){
    node.style.transitionProperty = '';
    node.style.transitionDuration = '';
  }

  clearTimeout(this._ProcessTimer);
  this._ProcessTimer = null;
  this.SetProgress(0,0);
};

/** @ignore */
bbbfly.progressbar._onEnabledChanged = function(){
  var indicator = this.Controls.Indicator;
  if(indicator){indicator.SetVisible(this.Enabled);}
};

/** @ignore */
bbbfly.progressbutton._getText = function(){
  if(!this._InProcess){
    return this.GetText.callParent();
  }

  if(String.isString(this.ProcessText)){
    return this.ProcessText;
  }
  else if(String.isString(this.ProcessTextRes)){
    return ngTxt(this.ProcessTextRes);
  }
  return null;
};

/** @ignore */
bbbfly.progressbutton._getIcon = function(){
  if(!this._InProcess){
    return this.GetIcon.callParent();
  }
  return (Object.isObject(this.ProcessIcon)
    ? this.ProcessIcon : {});
};

/** @ignore */
bbbfly.progressbutton._startProcess = function(){
  if(!this._InProcess){
    this._InProcess = true;

    this.SetReadOnly(true);
    this.Update();
  }
};

/** @ignore */
bbbfly.progressbutton._endProcess = function(){
  if(this._InProcess){
    this._InProcess = false;

    this.SetReadOnly(false);
    this.Update();
  }
};

/** @ignore */
bbbfly.progressbutton._runCooldown = function(duration){
  if(!Number.isInteger(duration)){duration = 0;}
  if(duration <= 0){return;}

  this.StartProcess();
  var self = this;

  if(this._CooldownTimer){
    clearTimeout(this._CooldownTimer);
  }

  this._CooldownTimer = function(){
    clearTimeout(self._CooldownTimer);
    self.EndProcess();
  };

  setTimeout(this._CooldownTimer,(duration*1000));
};

/** @ignore */
bbbfly.progressbutton._onClick = function(){
  this.RunCooldown(this.CooldownDuration);
};

/**
 * @class
 * @type control
 * @extends bbbfly.Image
 *
 * @inpackage progress
 *
 * @param {bbbfly.ProgressRing.Definition} [def=undefined] - Descendant definition
 * @param {object} [ref=undefined] - Reference owner
 * @param {object|string} [parent=undefined] - Parent DIV element or it's ID
 */
bbbfly.ProgressRing = function(def,ref,parent){
  return ngCreateControlAsType(def,'bbbfly.Image',ref,parent);
};

/**
 * @class
 * @type control
 * @extends bbbfly.Frame
 *
 * @inpackage progress
 *
 * @param {bbbfly.ProgressBar.Definition} [def=undefined] - Descendant definition
 * @param {object} [ref=undefined] - Reference owner
 * @param {object|string} [parent=undefined] - Parent DIV element or it's ID
 */
bbbfly.ProgressBar = function(def,ref,parent){
  def = def || {};

  ng_MergeDef(def,{
    ParentReferences: false,
    Data: {
      /** @private */
      _Progress: null,
      /** @private */
      _ProcessTimer: null
    },
    Controls: {
      Indicator: {
        Type: 'bbbfly.Frame',
        className: 'Indicator'
      }
    },
    Events: {
      /** @private */
      OnEnabledChanged: bbbfly.progressbar._onEnabledChanged
    },
    Methods: {
      /** @private */
      DoProcess: bbbfly.progressbar._doProcess,

      /**
       * @function
       * @name Reset
       * @memberof bbbfly.ProgressBar#
       */
      Reset: bbbfly.progressbar._reset,
      /**
       * @function
       * @name SetProgress
       * @memberof bbbfly.ProgressBar#
       *
       * @param {integer} [end] - Indicator end percentage
       * @param {integer} [start=0] - Indicator start percentage
       */
      SetProgress: bbbfly.progressbar._setProgress,
      /**
       * @function
       * @name StartProcess
       * @memberof bbbfly.ProgressBar#
       *
       * @see {@link bbbfly.ProgressBar#EndProcess|EndProcess()}
       */
      StartProcess: bbbfly.progressbar._startProcess,
      /**
       * @function
       * @name EndProcess
       * @memberof bbbfly.ProgressBar#
       *
       * @see {@link bbbfly.ProgressBar#StartProcess|StartProcess()}
       */
      EndProcess: bbbfly.progressbar._endProcess
    }
  });

  return ngCreateControlAsType(def,'bbbfly.Frame',ref,parent);
};

/**
 * @class
 * @type control
 * @extends bbbfly.Button
 *
 * @inpackage progress
 *
 * @param {bbbfly.ProgressButton.Definition} [def=undefined] - Descendant definition
 * @param {object} [ref=undefined] - Reference owner
 * @param {object|string} [parent=undefined] - Parent DIV element or it's ID
 * 
 * @property {integer} [CooldownDuration=0] - Number of seconds
 * @property {string} [Text=null] - Text string in process
 * @property {string} [TextRes=null] - Text resource ID in process
 * @property {bbbfly.Renderer.image} [ProcessIcon=null] - Icon definition
 */
bbbfly.ProgressButton = function(def,ref,parent){
  def = def || {};

  ng_MergeDef(def,{
    Data: {
      CooldownDuration: 0,
      Icon: true,

      ProcessText: null,
      ProcessTextRes: null,
      ProcessIcon: null,

      /** @private */
      _InProcess: false,
      /** @private */
      _CooldownTimer: null
    },
    Events: {
      /** @private */
      OnClick: bbbfly.progressbutton._onClick
    },
    Methods: {
      /** @private */
      GetText: bbbfly.progressbutton._getText,
      /** @private */
      GetIcon: bbbfly.progressbutton._getIcon,

      /**
       * @function
       * @name StartProcess
       * @memberof bbbfly.ProgressButton#
       *
       * @see {@link bbbfly.ProgressButton#EndProcess|EndProcess()}
       * @see {@link bbbfly.ProgressButton#RunCooldown|RunCooldown()}
       */
      StartProcess: bbbfly.progressbutton._startProcess,
      /**
       * @function
       * @name EndProcess
       * @memberof bbbfly.ProgressButton#
       *
       * @see {@link bbbfly.ProgressBar#StartProcess|StartProcess()}
       * @see {@link bbbfly.ProgressButton#RunCooldown|RunCooldown()}
       */
      EndProcess: bbbfly.progressbutton._endProcess,
      /**
       * @function
       * @name Cooldown
       * @memberof bbbfly.ProgressButton#
       * 
       * @param {integer} [duration=0] -Number of seconds
       *
       * @see {@link bbbfly.ProgressBar#StartProcess|StartProcess()}
       * @see {@link bbbfly.ProgressButton#EndProcess|EndProcess()}
       */
      RunCooldown: bbbfly.progressbutton._runCooldown
    }
  });

  return ngCreateControlAsType(def,'bbbfly.Button',ref,parent);
};

/** @ignore */
ngUserControls = ngUserControls || new Array();
ngUserControls['bbbfly_progress'] = {
  OnInit: function(){
    ngRegisterControlType('bbbfly.ProgressRing',bbbfly.ProgressRing);
    ngRegisterControlType('bbbfly.ProgressBar',bbbfly.ProgressBar);
    ngRegisterControlType('bbbfly.ProgressButton',bbbfly.ProgressButton);
  }
};

/**
 * @interface Definition
 * @memberOf bbbfly.ProgressRing
 * @extends bbbfly.Image.Definition
 *
 * @description ProgressRing control definition
 */

/**
 * @interface Definition
 * @memberOf bbbfly.ProgressBar
 * @extends bbbfly.Frame.Definition
 *
 * @description ProgressBar control definition
 */

/**
 * @interface Definition
 * @memberOf bbbfly.ProgressButton
 * @extends bbbfly.Button.Definition
 *
 * @description ProgressButton control definition
 */
