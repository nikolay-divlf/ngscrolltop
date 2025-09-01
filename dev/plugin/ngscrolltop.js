/**! ngscrolltop - v1.0.0
* https://divleaf.ru
* Copyright (c) 2025-2025 Goryachev Nikolay; */
(function($){
    jQuery.fn.ngscrolltop = function(options) {
        options = options == undefined ? {} : options;
        return $(this).map(function() {
            var base_options = $.extend(true, {
                self: this,
                lining_style_key: '/*******add_plugin_ngscrolltop*******/',
                lining: {
                    
                },
                setOptions: function(options) {
                    this.events.setOptionsBefore(this.getOptions());
                    for (var key_option in options) {
                        for (var key_base_option in this) {
                            if (key_option == key_base_option && typeof this[key_option] == 'function') {
                                delete options[key_option];
                            }
                        }
                    }
                    this.events.setOptionsAfter(options);
                    $.extend(true, this, options, true);
                },
                getOptions: function() {
                    this.events.getOptions();
                    var return_options = {};
                    for (var key_option in this) {
                        if (key_option != 'setOptions' && key_option != 'getOptions') {
                            return_options[key_option] = base_options[key_option];
                        }
                    }
                    return return_options;
                }
            }, options, true);

            function init() {
                
            }

            this.ngscrolltop = (function() {
                if (!$(base_options.self).data('initNgScrolltop')) {
                    init();
                    $(base_options.self).data('initNgScrolltop', true);
                }
                return {
                    setOptions: function(options) {
                        base_options.setOptions(options);
                    },
                    getOptions: function() {
                        return base_options.getOptions();
                    },
                    /*update: function() {
                        base_options.events.update('fun_update', base_options.getOptions());
                    },*/
                    destroy: function() {
                        $(base_options.self).removeData('initNgScrolltop');
                    },
                };
            })();
            return this;
        });
    };
})(jQuery);