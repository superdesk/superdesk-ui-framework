/* eslint-disable */

import {getSpriteIcon, getSpriteIconPixels} from '../../app-typescript/components/IconV2';

// `data-icon` takes a legacy icon-font name. Draw it from the sprite where it has an equivalent,
// and from the icon font where it does not.
function createIcon(name) {
    var spriteName = getSpriteIcon(name);

    if (spriteName == null) {
        return '<i class="icon-' + name + '"></i>';
    }

    var pixels = getSpriteIconPixels('small');

    return '<svg class="sd-icon-v2" width="' + pixels + '" height="' + pixels + '" focusable="false" aria-hidden="true">' +
        '<use href="#icon-' + spriteName + '"></use></svg>';
}

sdCheck.$inject = ['$parse'];
function sdCheck($parse) {
    return {
        require: 'ngModel',
        replace: true,
        transclude: true,
        template: '<span class="sd-check__wrapper">' +
                '<span class="sd-checkbox"></span><label ng-transclude></label></span>',
        link: function ($scope, element, attrs, ngModel) {
            $scope.testId = attrs.testId || '';

            var label = element.find('label'),
                    checkbox = element.find('span'),
                    isChecked = $parse(attrs.ngChecked)($scope);

            if (isChecked) {
                if (attrs.type === 'radio') {
                    ngModel.$setViewValue(attrs.ngValue);
                }

                if (attrs.ngTrueValue) {
                    ngModel.$setViewValue(attrs.ngTrueValue);
                }

                ngModel.$setViewValue(!ngModel.$viewValue);
            }

            ngModel.$render = function () {
                render(label, checkbox, ngModel.$viewValue);
            };

            $scope.$watch(attrs.ngModel, function () {
                render(label, checkbox, ngModel.$viewValue);
            });

            element.on('click', function () {
                if (attrs.disabled) {
                    return false;
                }

                $scope.$apply(function () {
                    if (attrs.type === 'radio') {
                        return ngModel.$setViewValue(attrs.ngValue);
                    }

                    if (attrs.ngTrueValue) {
                        return ngModel.$setViewValue(ngModel.$viewValue ===
                                attrs.ngTrueValue ? attrs.ngFalseValue : attrs.ngTrueValue);
                    }

                    return ngModel.$setViewValue(!ngModel.$viewValue);
                });
            });

            function render(label, checkbox, value) {
                if (attrs.type === 'radio') {
                    value = ngModel.$viewValue === attrs.ngValue;
                    checkbox.addClass('sd-checkbox--radio');
                }

                if (attrs.ngTrueValue) {
                    value = ngModel.$viewValue === attrs.ngTrueValue;
                }

                if (attrs.disabled) {
                    checkbox.addClass('sd-checkbox sd-checkbox--disabled');
                    label.addClass('sd-label--disabled');
                }

                if (attrs.icon) {
                    checkbox.html(createIcon(attrs.icon)).append(label).addClass('sd-checkbox sd-checkbox--button-style');
                }

                checkbox.toggleClass('checked', !!value).attr('checked', !!value);

                if (attrs.labelPosition !== 'inside') {
                    label.toggleClass('label--active', !!value);
                }
            }

            // CHECKBOX STYLING
            if (attrs.labelPosition === 'inside') {
                checkbox.html(label).addClass('sd-checkbox sd-checkbox--button-style');

                if (attrs.icon) {
                    checkbox.prepend(createIcon(attrs.icon));
                }

            } else if (attrs.labelPosition === 'left') {
                label.after(checkbox);
            }
        }
    };
}

angular.module('superdesk-ui.check', [])
        .directive('sdCheck', sdCheck);
