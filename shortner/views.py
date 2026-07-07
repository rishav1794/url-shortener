from django.shortcuts import render
from rest_framework import viewsets
from rest_framework.response import Response
from rest_framework.decorators import action
from django.shortcuts import redirect
from django.http import Http404
from .models import ShortURL
from .serializers import ShortURLSerializer


class ShortURLViewSet(viewsets.ModelViewSet):
    queryset = ShortURL.objects.all().order_by('-created_at')
    serializer_class = ShortURLSerializer

def redirect_short_url(request, short_code):
    try:
        url_obj = ShortURL.objects.get(short_code=short_code)
    except ShortURL.DoesNotExist:
        raise Http404("Short URL not found")
    
    url_obj.click_count += 1
    url_obj.save()

    return redirect(url_obj.original_url)