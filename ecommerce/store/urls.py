from django.urls import path
from . import views


urlpatterns = [
    path('', views.login, name='login'),
    path('', views.login, name='logout'),
    path('store', views.store, name='store'),
    path('checkout/', views.checkout, name='checkout'),
    path('cart/', views.cart, name='cart'), 
    path('process_order/', views.processOrder, name="process_order"),
    path('update_item/', views.updateItem, name='update_item'),
    path('product/<int:product_id>/', views.product_detail, name='product_detail'),
]

