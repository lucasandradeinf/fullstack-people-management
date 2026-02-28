from django.urls import path
from . import views

urlpatterns = [
    path('', views.pessoas_list_create),
    path('<int:id>/', views.pessoa_detail),
    path('<int:id>/peso-ideal/', views.peso_ideal),
]