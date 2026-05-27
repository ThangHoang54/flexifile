import asyncio
import os
import shutil
import tempfile
import zipfile
import tarfile
import gzip
import bz2
import lzma
import py7zr
import rarfile
from pathlib import Path

# ================= ZIP =============== #
async def convert_zip_to_tar(input_path: Path, output_path: Path) -> None: # checked
    def _process():
        temp_dir = tempfile.mkdtemp()
        try:
            with zipfile.ZipFile(input_path, "r") as z: z.extractall(temp_dir)
            with tarfile.open(output_path, "w") as tar: tar.add(temp_dir, arcname=".")
        finally:
            shutil.rmtree(temp_dir, ignore_errors=True)
    await asyncio.to_thread(_process)

async def convert_zip_to_gz(input_path: Path, output_path: Path) -> None: # checked
    def _process():
        with open(input_path, "rb") as src, gzip.open(output_path, "wb") as dst:
            shutil.copyfileobj(src, dst)
    await asyncio.to_thread(_process)

async def convert_zip_to_tar_gz(input_path: Path, output_path: Path) -> None: # checked
    def _process():
        temp_dir = tempfile.mkdtemp()
        try:
            with zipfile.ZipFile(input_path, "r") as z: z.extractall(temp_dir)
            with tarfile.open(output_path, "w:gz") as tar: tar.add(temp_dir, arcname=".")
        finally:
            shutil.rmtree(temp_dir, ignore_errors=True)
    await asyncio.to_thread(_process)

async def convert_zip_to_7z(input_path: Path, output_path: Path) -> None: # checked
    def _process():
        temp_dir = tempfile.mkdtemp()
        try:
            with zipfile.ZipFile(input_path, "r") as z: z.extractall(temp_dir)
            with py7zr.SevenZipFile(str(output_path), 'w') as archive: archive.writeall(temp_dir, arcname='.')
        finally:
            shutil.rmtree(temp_dir, ignore_errors=True)
    await asyncio.to_thread(_process)

# ================= TAR =============== #
async def convert_tar_to_zip(input_path: Path, output_path: Path) -> None: # checked
    def _process():
        temp_dir = tempfile.mkdtemp()
        try:
            with tarfile.open(input_path, "r") as tar: tar.extractall(temp_dir)
            with zipfile.ZipFile(output_path, "w", zipfile.ZIP_DEFLATED) as z:
                for root, _, files in os.walk(temp_dir):
                    for file in files:
                        full_path = os.path.join(root, file)
                        z.write(full_path, arcname=os.path.relpath(full_path, temp_dir))
        finally:
            shutil.rmtree(temp_dir, ignore_errors=True)
    await asyncio.to_thread(_process)

async def convert_tar_to_gz(input_path: Path, output_path: Path) -> None: # checked
    def _process():
        with open(input_path, "rb") as src, gzip.open(output_path, "wb") as dst:
            shutil.copyfileobj(src, dst)
    await asyncio.to_thread(_process)

async def convert_tar_to_7z(input_path: Path, output_path: Path) -> None: # checked
    def _process():
        temp_dir = tempfile.mkdtemp()
        try:
            with tarfile.open(input_path, "r") as tar: tar.extractall(temp_dir)
            with py7zr.SevenZipFile(str(output_path), 'w') as archive: archive.writeall(temp_dir, arcname='.')
        finally:
            shutil.rmtree(temp_dir, ignore_errors=True)
    await asyncio.to_thread(_process)

# ================= TAR.GZ =============== #
async def convert_tar_gz_to_zip(input_path: Path, output_path: Path) -> None: # checked
    def _process():
        temp_dir = tempfile.mkdtemp()
        try:
            with tarfile.open(input_path, "r:gz") as tar: tar.extractall(temp_dir)
            with zipfile.ZipFile(output_path, "w", zipfile.ZIP_DEFLATED) as z:
                for root, _, files in os.walk(temp_dir):
                    for file in files:
                        full_path = os.path.join(root, file)
                        z.write(full_path, arcname=os.path.relpath(full_path, temp_dir))
        finally:
            shutil.rmtree(temp_dir, ignore_errors=True)
    await asyncio.to_thread(_process)

async def convert_tar_gz_to_7z(input_path: Path, output_path: Path) -> None: # checked
    def _process():
        temp_dir = tempfile.mkdtemp()
        try:
            with tarfile.open(input_path, "r:gz") as tar: tar.extractall(temp_dir)
            with py7zr.SevenZipFile(str(output_path), 'w') as archive: archive.writeall(temp_dir, arcname='.')
        finally:
            shutil.rmtree(temp_dir, ignore_errors=True)
    await asyncio.to_thread(_process)

# ================= TAR.BZ2 =============== #
async def convert_tar_bz2_to_zip(input_path: Path, output_path: Path) -> None: # checked
    def _process():
        temp_dir = tempfile.mkdtemp()
        try:
            with tarfile.open(input_path, "r:bz2") as tar: tar.extractall(temp_dir)
            with zipfile.ZipFile(output_path, "w", zipfile.ZIP_DEFLATED) as z:
                for root, _, files in os.walk(temp_dir):
                    for file in files:
                        full_path = os.path.join(root, file)
                        z.write(full_path, arcname=os.path.relpath(full_path, temp_dir))
        finally:
            shutil.rmtree(temp_dir, ignore_errors=True)
    await asyncio.to_thread(_process)

async def convert_tar_bz2_to_tar_gz(input_path: Path, output_path: Path) -> None: # checked
    def _process():
        temp_dir = tempfile.mkdtemp()
        try:
            with tarfile.open(input_path, "r:bz2") as tar: tar.extractall(temp_dir)
            with tarfile.open(output_path, "w:gz") as tar: tar.add(temp_dir, arcname=".")
        finally:
            shutil.rmtree(temp_dir, ignore_errors=True)
    await asyncio.to_thread(_process)

# ================= TAR.XZ =============== #
async def convert_tar_xz_to_zip(input_path: Path, output_path: Path) -> None: # checked
    def _process():
        temp_dir = tempfile.mkdtemp()
        try:
            with tarfile.open(input_path, "r:xz") as tar: tar.extractall(temp_dir)
            with zipfile.ZipFile(output_path, "w", zipfile.ZIP_DEFLATED) as z:
                for root, _, files in os.walk(temp_dir):
                    for file in files:
                        full_path = os.path.join(root, file)
                        z.write(full_path, arcname=os.path.relpath(full_path, temp_dir))
        finally:
            shutil.rmtree(temp_dir, ignore_errors=True)
    await asyncio.to_thread(_process)

async def convert_tar_xz_to_tar_gz(input_path: Path, output_path: Path) -> None: # checked
    def _process():
        temp_dir = tempfile.mkdtemp()
        try:
            with tarfile.open(input_path, "r:xz") as tar: tar.extractall(temp_dir)
            with tarfile.open(output_path, "w:gz") as tar: tar.add(temp_dir, arcname=".")
        finally:
            shutil.rmtree(temp_dir, ignore_errors=True)
    await asyncio.to_thread(_process)

# ================= GZ / BZ2 / XZ (Single files vs Tar wraps) =============== #
async def convert_gz_to_zip(input_path: Path, output_path: Path) -> None: # checked
    def _process():
        temp_dir = tempfile.mkdtemp()
        try:
            decompressed_path = os.path.join(temp_dir, "file")
            with gzip.open(input_path, "rb") as gz, open(decompressed_path, "wb") as out: shutil.copyfileobj(gz, out)
            with zipfile.ZipFile(output_path, "w", zipfile.ZIP_DEFLATED) as z: z.write(decompressed_path, arcname="file")
        finally:
            shutil.rmtree(temp_dir, ignore_errors=True)
    await asyncio.to_thread(_process)

async def convert_gz_to_tar(input_path: Path, output_path: Path) -> None: # checked
    def _process():
        temp_dir = tempfile.mkdtemp()
        try:
            decompressed_path = os.path.join(temp_dir, "file")
            with gzip.open(input_path, "rb") as gz, open(decompressed_path, "wb") as out: shutil.copyfileobj(gz, out)
            with tarfile.open(output_path, "w") as tar: tar.add(decompressed_path, arcname="file")
        finally:
            shutil.rmtree(temp_dir, ignore_errors=True)
    await asyncio.to_thread(_process)

async def convert_bz2_to_zip(input_path: Path, output_path: Path) -> None: # checked
    def _process():
        temp_dir = tempfile.mkdtemp()
        try:
            decompressed_path = os.path.join(temp_dir, "file")
            with bz2.open(input_path, "rb") as bz, open(decompressed_path, "wb") as out: shutil.copyfileobj(bz, out)
            with zipfile.ZipFile(output_path, "w", zipfile.ZIP_DEFLATED) as z: z.write(decompressed_path, arcname="file")
        finally:
            shutil.rmtree(temp_dir, ignore_errors=True)
    await asyncio.to_thread(_process)

async def convert_bz2_to_tar(input_path: Path, output_path: Path) -> None: # checked
    def _process():
        temp_dir = tempfile.mkdtemp()
        try:
            decompressed_path = os.path.join(temp_dir, "file")
            with bz2.open(input_path, "rb") as bz, open(decompressed_path, "wb") as out: shutil.copyfileobj(bz, out)
            with tarfile.open(output_path, "w") as tar: tar.add(decompressed_path, arcname="file")
        finally:
            shutil.rmtree(temp_dir, ignore_errors=True)
    await asyncio.to_thread(_process)

async def convert_xz_to_zip(input_path: Path, output_path: Path) -> None: # checked
    def _process():
        temp_dir = tempfile.mkdtemp()
        try:
            decompressed_path = os.path.join(temp_dir, "file")
            with lzma.open(input_path, "rb") as xz, open(decompressed_path, "wb") as out: shutil.copyfileobj(xz, out)
            with zipfile.ZipFile(output_path, "w", zipfile.ZIP_DEFLATED) as z: z.write(decompressed_path, arcname="file")
        finally:
            shutil.rmtree(temp_dir, ignore_errors=True)
    await asyncio.to_thread(_process)

async def convert_xz_to_tar(input_path: Path, output_path: Path) -> None: # checked
    def _process():
        temp_dir = tempfile.mkdtemp()
        try:
            decompressed_path = os.path.join(temp_dir, "file")
            with lzma.open(input_path, "rb") as xz, open(decompressed_path, "wb") as out: shutil.copyfileobj(xz, out)
            with tarfile.open(output_path, "w") as tar: tar.add(decompressed_path, arcname="file")
        finally:
            shutil.rmtree(temp_dir, ignore_errors=True)
    await asyncio.to_thread(_process)

# ================= 7Z & RAR =============== #
async def convert_7z_to_zip(input_path: Path, output_path: Path) -> None: # checked
    def _process():
        temp_dir = tempfile.mkdtemp()
        try:
            with py7zr.SevenZipFile(str(input_path), "r") as z: z.extractall(path=temp_dir)
            with zipfile.ZipFile(output_path, "w", zipfile.ZIP_DEFLATED) as z:
                for root, _, files in os.walk(temp_dir):
                    for file in files:
                        full_path = os.path.join(root, file)
                        z.write(full_path, arcname=os.path.relpath(full_path, temp_dir))
        finally:
            shutil.rmtree(temp_dir, ignore_errors=True)
    await asyncio.to_thread(_process)

async def convert_7z_to_tar(input_path: Path, output_path: Path) -> None: # checked
    def _process():
        temp_dir = tempfile.mkdtemp()
        try:
            with py7zr.SevenZipFile(str(input_path), "r") as z: z.extractall(path=temp_dir)
            with tarfile.open(output_path, "w") as tar: tar.add(temp_dir, arcname=".")
        finally:
            shutil.rmtree(temp_dir, ignore_errors=True)
    await asyncio.to_thread(_process)

async def convert_rar_to_zip(input_path: Path, output_path: Path) -> None: # checked
    def _process():
        temp_dir = tempfile.mkdtemp()
        try:
            with rarfile.RarFile(str(input_path), "r") as rf: rf.extractall(path=temp_dir)
            with zipfile.ZipFile(output_path, "w", zipfile.ZIP_DEFLATED) as z:
                for root, _, files in os.walk(temp_dir):
                    for file in files:
                        full_path = os.path.join(root, file)
                        z.write(full_path, arcname=os.path.relpath(full_path, temp_dir))
        finally:
            shutil.rmtree(temp_dir, ignore_errors=True)
    await asyncio.to_thread(_process)

async def convert_rar_to_tar(input_path: Path, output_path: Path) -> None: # checked
    def _process():
        temp_dir = tempfile.mkdtemp()
        try:
            with rarfile.RarFile(str(input_path), "r") as rf: rf.extractall(path=temp_dir)
            with tarfile.open(output_path, "w") as tar: tar.add(temp_dir, arcname=".")
        finally:
            shutil.rmtree(temp_dir, ignore_errors=True)
    await asyncio.to_thread(_process)