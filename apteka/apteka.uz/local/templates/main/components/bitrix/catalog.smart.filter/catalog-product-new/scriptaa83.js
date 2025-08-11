if(!window.JCSmartFilterBinds){
    $(document).ready(function(){
        $(document).on('click', '.delete_filter', function(){
            var _this = $(this);
            _this.closest('.bx_filter_parameters_box').find('input[type=text]').val('');
            _this.closest('.bx_filter_parameters_box').removeClass('set');
            _this.closest('.bx_filter_parameters_box').find('.pict label').removeClass('active');

            var t = false;
            _this.closest('.bx_filter_parameters_box').find('input').each(function(){
                var __this = this;
                $(__this).prop('checked', false);

                if($(__this).attr('type') == 'text')
                    $(__this).val('');

                if(t)
                    clearTimeout(t);

                t = setTimeout(function(){
                    //smartFilters.reload(__this);
                }, 100);
            }).promise().done(function(){
                setTimeout(function(){
                    _this.closest('form').find('.aptekauz-goods-filter__side-btn-show').click();
                }, 800);
            });
        });
        if($('.aptekauz-goods-filter__links').length == 0){
            $('.aptekauz-goods-main__category-btn').hide();
        }
    })
}